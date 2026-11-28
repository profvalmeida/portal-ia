"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { autorAtual } from "@/lib/autor";
import { sql } from "@/lib/db";
import { TAG_NOTICIAS } from "@/lib/noticias";

export type CampoNoticia = "titulo" | "resumo" | "corpo" | "capa" | "categoriaId";

export type EstadoForm = {
  erros?: Partial<Record<CampoNoticia, string>>;
  mensagem?: string;
  ok?: boolean;
};

type DadosNoticia = Record<CampoNoticia, string>;

const LIMITES: Record<Exclude<CampoNoticia, "capa" | "categoriaId">, [number, number, string]> = {
  titulo: [5, 200, "O título"],
  resumo: [10, 300, "O resumo"],
  corpo: [20, 50_000, "O corpo"],
};

function texto(formData: FormData, campo: string): string {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor.trim() : "";
}

function idValido(valor: string): boolean {
  return /^\d{1,18}$/.test(valor);
}

async function validar(formData: FormData): Promise<{ dados: DadosNoticia; erros: EstadoForm["erros"] }> {
  const dados: DadosNoticia = {
    titulo: texto(formData, "titulo"),
    resumo: texto(formData, "resumo"),
    corpo: texto(formData, "corpo"),
    capa: texto(formData, "capa"),
    categoriaId: texto(formData, "categoriaId"),
  };
  const erros: NonNullable<EstadoForm["erros"]> = {};

  for (const [campo, [min, max, nome]] of Object.entries(LIMITES) as [
    keyof typeof LIMITES,
    [number, number, string],
  ][]) {
    const tamanho = dados[campo].length;
    if (tamanho === 0) erros[campo] = `${nome} é obrigatório.`;
    else if (tamanho < min) erros[campo] = `${nome} precisa ter pelo menos ${min} caracteres.`;
    else if (tamanho > max) erros[campo] = `${nome} pode ter no máximo ${max} caracteres.`;
  }

  if (dados.capa === "") {
    erros.capa = "Informe a URL da capa.";
  } else {
    try {
      const url = new URL(dados.capa);
      if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
      if (dados.capa.length > 2000) erros.capa = "A URL da capa é longa demais.";
    } catch {
      erros.capa = "A capa precisa ser uma URL começando com http:// ou https://.";
    }
  }

  if (!idValido(dados.categoriaId)) {
    erros.categoriaId = "Escolha uma categoria.";
  } else {
    const existe = await sql`SELECT 1 FROM categories WHERE id = ${dados.categoriaId}`;
    if (existe.length === 0) erros.categoriaId = "Categoria inválida.";
  }

  return { dados, erros };
}

function gerarSlug(titulo: string): string {
  const base = titulo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
  return base || "noticia";
}

async function slugDisponivel(titulo: string): Promise<string> {
  const base = gerarSlug(titulo);
  const linhas = await sql`
    SELECT slug FROM articles WHERE slug = ${base} OR slug LIKE ${base + "-%"}
  `;
  const usados = new Set(linhas.map((l) => l.slug as string));
  if (!usados.has(base)) return base;
  let n = 2;
  while (usados.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

function ehViolacaoUnica(erro: unknown): boolean {
  return typeof erro === "object" && erro !== null && "code" in erro && erro.code === "23505";
}

/**
 * Cria (sem `id`) ou atualiza (com `id`) uma notícia do autor atual.
 * O botão clicado manda `acao`: "publicar" deixa publicada; "rascunho" salva como rascunho
 * (numa notícia publicada, isso é despublicar).
 */
export async function salvarNoticia(_anterior: EstadoForm, formData: FormData): Promise<EstadoForm> {
  const autor = await autorAtual();
  const acao = texto(formData, "acao");
  if (acao !== "publicar" && acao !== "rascunho") {
    return { mensagem: "Ação inválida." };
  }
  const status = acao === "publicar" ? "publicado" : "rascunho";

  const { dados, erros } = await validar(formData);
  if (erros && Object.keys(erros).length > 0) {
    return { erros, mensagem: "Confira os campos destacados." };
  }

  const id = texto(formData, "id");

  if (id === "") {
    let novoId: string;
    try {
      const slug = await slugDisponivel(dados.titulo);
      const linhas = await sql`
        INSERT INTO articles (slug, titulo, resumo, corpo, capa, categoria_id, autor_id, status, publicado_em)
        VALUES (${slug}, ${dados.titulo}, ${dados.resumo}, ${dados.corpo}, ${dados.capa},
                ${dados.categoriaId}, ${autor.id}, ${status},
                ${status === "publicado" ? new Date().toISOString() : null})
        RETURNING id::text AS id
      `;
      novoId = linhas[0].id as string;
    } catch (erro) {
      if (ehViolacaoUnica(erro)) {
        return { mensagem: "Já existe uma notícia com um endereço parecido. Tente de novo." };
      }
      throw erro;
    }
    updateTag(TAG_NOTICIAS);
    redirect(`/painel/${novoId}/editar?criada=1`);
  }

  if (!idValido(id)) return { mensagem: "Notícia inválida." };

  // O slug não muda na edição, para não quebrar links já publicados.
  const linhas = await sql`
    UPDATE articles SET
      titulo = ${dados.titulo},
      resumo = ${dados.resumo},
      corpo = ${dados.corpo},
      capa = ${dados.capa},
      categoria_id = ${dados.categoriaId},
      status = ${status},
      publicado_em = CASE WHEN ${status} = 'publicado' THEN COALESCE(publicado_em, now())
                          ELSE publicado_em END,
      atualizado_em = now()
    WHERE id = ${id} AND autor_id = ${autor.id}
    RETURNING id
  `;
  if (linhas.length === 0) return { mensagem: "Notícia não encontrada." };

  updateTag(TAG_NOTICIAS);
  return {
    ok: true,
    mensagem: status === "publicado" ? "Notícia publicada e salva." : "Rascunho salvo.",
  };
}

/** Muda só o status (publicar/despublicar) de uma notícia do autor atual. */
export async function alterarStatus(formData: FormData): Promise<void> {
  const autor = await autorAtual();
  const id = texto(formData, "id");
  const acao = texto(formData, "acao");
  if (!idValido(id) || (acao !== "publicar" && acao !== "despublicar")) {
    redirect("/painel?erro=nao-encontrada");
  }

  const linhas =
    acao === "publicar"
      ? await sql`
          UPDATE articles
          SET status = 'publicado', publicado_em = COALESCE(publicado_em, now()), atualizado_em = now()
          WHERE id = ${id} AND autor_id = ${autor.id}
          RETURNING id
        `
      : await sql`
          UPDATE articles SET status = 'rascunho', atualizado_em = now()
          WHERE id = ${id} AND autor_id = ${autor.id}
          RETURNING id
        `;
  // Nenhuma linha: a notícia não existe (ou é de outro autor). Avisa em vez de falhar calado.
  if (linhas.length === 0) redirect("/painel?erro=nao-encontrada");
  updateTag(TAG_NOTICIAS);
}

/** Exclui uma notícia do autor atual. A confirmação acontece na página antes de chamar. */
export async function excluirNoticia(formData: FormData): Promise<void> {
  const autor = await autorAtual();
  const id = texto(formData, "id");
  if (!idValido(id)) redirect("/painel?erro=nao-encontrada");

  const linhas = await sql`
    DELETE FROM articles WHERE id = ${id} AND autor_id = ${autor.id} RETURNING id
  `;
  // Só confirma a exclusão se uma linha foi de fato apagada.
  if (linhas.length === 0) redirect("/painel?erro=nao-encontrada");
  updateTag(TAG_NOTICIAS);
  redirect("/painel?excluida=1");
}

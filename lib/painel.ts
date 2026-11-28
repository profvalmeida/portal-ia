// Leituras do painel do autor. Sem cache: o autor precisa ver sempre o estado atual,
// inclusive rascunhos. Toda consulta filtra pelo autor recebido.
import { sql } from "@/lib/db";
import type { StatusNoticia } from "@/lib/noticias";

export type Categoria = { id: string; nome: string };

export type NoticiaPainel = {
  id: string;
  slug: string;
  titulo: string;
  resumo: string;
  corpo: string;
  capa: string;
  categoriaId: string;
  categoria: string;
  status: StatusNoticia;
  publicadoEm: string | null;
  atualizadoEm: string;
};

function paraNoticiaPainel(linha: Record<string, unknown>): NoticiaPainel {
  const l = linha as Omit<NoticiaPainel, "publicadoEm" | "atualizadoEm"> & {
    publicadoEm: Date | string | null;
    atualizadoEm: Date | string;
  };
  return {
    ...l,
    publicadoEm: l.publicadoEm ? new Date(l.publicadoEm).toISOString() : null,
    atualizadoEm: new Date(l.atualizadoEm).toISOString(),
  };
}

export function ehStatus(valor: unknown): valor is StatusNoticia {
  return valor === "rascunho" || valor === "publicado";
}

/** Notícias do autor, das atualizadas mais recentemente para as mais antigas. */
export async function listarDoAutor(
  autorId: string,
  status: StatusNoticia | null,
): Promise<NoticiaPainel[]> {
  const linhas = await sql`
    SELECT a.id::text AS id, a.slug, a.titulo, a.resumo, a.corpo, a.capa, a.status,
           a.categoria_id::text AS "categoriaId", c.nome AS categoria,
           a.publicado_em AS "publicadoEm", a.atualizado_em AS "atualizadoEm"
    FROM articles a
    JOIN categories c ON c.id = a.categoria_id
    WHERE a.autor_id = ${autorId}
      AND (${status}::text IS NULL OR a.status = ${status})
    ORDER BY a.atualizado_em DESC, a.id DESC
  `;
  return linhas.map(paraNoticiaPainel);
}

/** Uma notícia do autor pelo id, ou `null` se não existir ou for de outro autor. */
export async function buscarDoAutor(id: string, autorId: string): Promise<NoticiaPainel | null> {
  if (!/^\d{1,18}$/.test(id)) return null;
  const linhas = await sql`
    SELECT a.id::text AS id, a.slug, a.titulo, a.resumo, a.corpo, a.capa, a.status,
           a.categoria_id::text AS "categoriaId", c.nome AS categoria,
           a.publicado_em AS "publicadoEm", a.atualizado_em AS "atualizadoEm"
    FROM articles a
    JOIN categories c ON c.id = a.categoria_id
    WHERE a.id = ${id} AND a.autor_id = ${autorId}
  `;
  return linhas.length > 0 ? paraNoticiaPainel(linhas[0]) : null;
}

export async function listarCategorias(): Promise<Categoria[]> {
  const linhas = await sql`SELECT id::text AS id, nome FROM categories ORDER BY nome`;
  return linhas as Categoria[];
}

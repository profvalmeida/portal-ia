// Leitura das notícias no banco (etapa 3). Só notícias publicadas saem daqui.

import { cacheLife, cacheTag } from "next/cache";
import { sql } from "@/lib/db";

export type StatusNoticia = "rascunho" | "publicado";

export type Noticia = {
  slug: string;
  titulo: string;
  resumo: string;
  /** Corpo em Markdown; sempre renderizado pelo componente `Markdown` (sanitizado). */
  corpo: string;
  categoria: string;
  autor: string;
  capa: string;
  /** Data ISO 8601 com fuso. */
  publicadoEm: string;
  status: StatusNoticia;
};

/** Tag de cache das leituras; invalidar com `revalidateTag`/`updateTag` ao salvar notícias. */
export const TAG_NOTICIAS = "noticias";

type LinhaNoticia = Omit<Noticia, "publicadoEm"> & { publicadoEm: Date | string };

function paraNoticia(linha: Record<string, unknown>): Noticia {
  const l = linha as LinhaNoticia;
  return { ...l, publicadoEm: new Date(l.publicadoEm).toISOString() };
}

/** Notícias publicadas, da mais recente para a mais antiga. Rascunhos nunca entram. */
export async function listarPublicadas(): Promise<Noticia[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAG_NOTICIAS);

  const linhas = await sql`
    SELECT a.slug, a.titulo, a.resumo, a.corpo, a.capa, a.status,
           a.publicado_em AS "publicadoEm",
           c.nome AS categoria, u.nome AS autor
    FROM articles a
    JOIN categories c ON c.id = a.categoria_id
    JOIN users u ON u.id = a.autor_id
    WHERE a.status = 'publicado'
    ORDER BY a.publicado_em DESC, a.id DESC
  `;
  return linhas.map(paraNoticia);
}

/** Uma notícia publicada pelo slug, ou `null` (rascunho também retorna `null`). */
export async function buscarPublicadaPorSlug(slug: string): Promise<Noticia | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(TAG_NOTICIAS);

  const linhas = await sql`
    SELECT a.slug, a.titulo, a.resumo, a.corpo, a.capa, a.status,
           a.publicado_em AS "publicadoEm",
           c.nome AS categoria, u.nome AS autor
    FROM articles a
    JOIN categories c ON c.id = a.categoria_id
    JOIN users u ON u.id = a.autor_id
    WHERE a.slug = ${slug} AND a.status = 'publicado'
  `;
  return linhas.length > 0 ? paraNoticia(linhas[0]) : null;
}

const formatoData = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

export function formatarData(iso: string): string {
  return formatoData.format(new Date(iso));
}

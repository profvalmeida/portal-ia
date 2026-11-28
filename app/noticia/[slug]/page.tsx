import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { buscarPublicadaPorSlug, formatarData, listarPublicadas } from "@/lib/noticias";
import styles from "@/app/noticia/[slug]/page.module.css";

export async function generateStaticParams() {
  const noticias = await listarPublicadas();
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/noticia/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await buscarPublicadaPorSlug(slug);
  if (!noticia) return { title: "Notícia não encontrada" };
  return { title: noticia.titulo, description: noticia.resumo };
}

export default async function PaginaNoticia({ params }: PageProps<"/noticia/[slug]">) {
  const { slug } = await params;
  const noticia = await buscarPublicadaPorSlug(slug);
  if (!noticia) notFound();

  return (
    <article className={`container ${styles.noticia}`}>
      <header className={styles.cabecalho}>
        <Link href="/" className={styles.voltar}>
          ← Voltar para o início
        </Link>
        <p className={styles.categoria}>{noticia.categoria}</p>
        <h1 className={styles.titulo}>{noticia.titulo}</h1>
        <p className={styles.resumo}>{noticia.resumo}</p>
        <p className={styles.meta}>
          Por <strong>{noticia.autor}</strong>
          {" · "}
          <time dateTime={noticia.publicadoEm}>{formatarData(noticia.publicadoEm)}</time>
        </p>
      </header>

      <div className={styles.capa}>
        {/* Capa por URL arbitrária (spec v1), por isso <img> e não next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={noticia.capa} alt="" width={1200} height={675} fetchPriority="high" />
      </div>

      <div className={styles.corpo}>
        <Markdown conteudo={noticia.corpo} />
      </div>
    </article>
  );
}

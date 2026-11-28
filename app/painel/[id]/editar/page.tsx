import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import ConfirmarExclusao from "@/components/ConfirmarExclusao";
import FormNoticia from "@/components/FormNoticia";
import { autorAtual } from "@/lib/autor";
import { buscarDoAutor, listarCategorias } from "@/lib/painel";
import styles from "@/app/painel/painel.module.css";

export const metadata: Metadata = { title: "Editar notícia" };

export default function PaginaEditar(props: PageProps<"/painel/[id]/editar">) {
  return (
    <div className={`container ${styles.painel}`}>
      <Link href="/painel" className={styles.voltar}>
        ← Minhas notícias
      </Link>
      <Suspense fallback={<p className={styles.vazio}>Carregando…</p>}>
        <Edicao {...props} />
      </Suspense>
    </div>
  );
}

async function Edicao({ params, searchParams }: PageProps<"/painel/[id]/editar">) {
  await connection();
  const { id } = await params;
  const { criada } = await searchParams;
  const autor = await autorAtual();
  const [noticia, categorias] = await Promise.all([
    buscarDoAutor(id, autor.id),
    listarCategorias(),
  ]);
  // Notícia de outro autor se comporta como inexistente.
  if (!noticia) notFound();

  const publicada = noticia.status === "publicado";

  return (
    <>
      <header className={styles.topo}>
        <h1 className={styles.titulo}>Editar notícia</h1>
        <p className={publicada ? styles.seloPublicado : styles.seloRascunho}>
          {publicada ? "● Publicado" : "○ Rascunho"}
        </p>
        {publicada && (
          <Link href={`/noticia/${noticia.slug}`} className={styles.botaoSecundario}>
            Ver no site
          </Link>
        )}
      </header>

      {criada === "1" && (
        <p role="status" className={styles.aviso}>
          ✓ Notícia criada{publicada ? " e publicada" : " como rascunho"}.
        </p>
      )}

      {/* key: remonta o formulário se outra notícia for aberta. */}
      <FormNoticia key={noticia.id} categorias={categorias} noticia={noticia} />

      <section className={styles.zonaPerigo} aria-labelledby="titulo-excluir">
        <h2 id="titulo-excluir" className={styles.subtitulo}>
          Excluir notícia
        </h2>
        <ConfirmarExclusao id={noticia.id} titulo={noticia.titulo} />
      </section>
    </>
  );
}

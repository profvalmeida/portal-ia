import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import ConfirmarExclusao from "@/components/ConfirmarExclusao";
import { sair } from "@/app/login/actions";
import { alterarStatus } from "@/app/painel/actions";
import { autorAtual } from "@/lib/autor";
import { formatarData, type StatusNoticia } from "@/lib/noticias";
import { ehStatus, listarDoAutor } from "@/lib/painel";
import styles from "@/app/painel/painel.module.css";

export const metadata: Metadata = { title: "Minhas notícias" };

const FILTROS: { rotulo: string; status: StatusNoticia | null }[] = [
  { rotulo: "Todas", status: null },
  { rotulo: "Rascunhos", status: "rascunho" },
  { rotulo: "Publicadas", status: "publicado" },
];

export default function PaginaPainel({ searchParams }: PageProps<"/painel">) {
  return (
    <div className={`container ${styles.painel}`}>
      <header className={styles.topo}>
        <h1 className={styles.titulo}>Minhas notícias</h1>
        <Link href="/painel/nova" className={styles.botaoPrimario}>
          + Nova notícia
        </Link>
        <form action={sair}>
          <button type="submit" className={styles.botaoSecundario}>
            Sair
          </button>
        </form>
      </header>
      <Suspense fallback={<p className={styles.vazio}>Carregando…</p>}>
        <ListaNoticias searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ListaNoticias({ searchParams }: Pick<PageProps<"/painel">, "searchParams">) {
  await connection();
  const params = await searchParams;
  const status = ehStatus(params.status) ? params.status : null;
  const autor = await autorAtual();
  const noticias = await listarDoAutor(autor.id, status);

  return (
    <>
      {params.erro === "nao-encontrada" && (
        <p role="alert" className={styles.avisoErro}>
          ⚠ Notícia não encontrada. Ela pode já ter sido excluída.
        </p>
      )}
      {params.excluida === "1" && (
        <p role="status" className={styles.aviso}>
          ✓ Notícia excluída.
        </p>
      )}

      <nav aria-label="Filtrar por status">
        <ul className={styles.filtros}>
          {FILTROS.map((f) => (
            <li key={f.rotulo}>
              <Link
                href={f.status ? `/painel?status=${f.status}` : "/painel"}
                aria-current={f.status === status ? "page" : undefined}
                className={styles.filtro}
              >
                {f.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {noticias.length === 0 ? (
        <p className={styles.vazio}>Nenhuma notícia por aqui.</p>
      ) : (
        <ul className={styles.lista}>
          {noticias.map((n) => (
            <li key={n.id} className={styles.item}>
              <div className={styles.itemTexto}>
                <p className={n.status === "publicado" ? styles.seloPublicado : styles.seloRascunho}>
                  {n.status === "publicado" ? "● Publicado" : "○ Rascunho"}
                </p>
                <h2 className={styles.itemTitulo}>
                  <Link href={`/painel/${n.id}/editar`}>{n.titulo}</Link>
                </h2>
                <p className={styles.meta}>
                  {n.categoria} · atualizada em{" "}
                  <time dateTime={n.atualizadoEm}>{formatarData(n.atualizadoEm)}</time>
                </p>
              </div>
              <div className={styles.acoes}>
                <Link href={`/painel/${n.id}/editar`} className={styles.botaoSecundario}>
                  Editar
                </Link>
                {n.status === "publicado" && (
                  <Link href={`/noticia/${n.slug}`} className={styles.botaoSecundario}>
                    Ver no site
                  </Link>
                )}
                <form action={alterarStatus}>
                  <input type="hidden" name="id" value={n.id} />
                  <button
                    type="submit"
                    name="acao"
                    value={n.status === "publicado" ? "despublicar" : "publicar"}
                    className={styles.botaoSecundario}
                  >
                    {n.status === "publicado" ? "Despublicar" : "Publicar"}
                  </button>
                </form>
                <ConfirmarExclusao id={n.id} titulo={n.titulo} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

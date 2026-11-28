import Link from "next/link";
import { formatarData, type Noticia } from "@/lib/noticias";
import styles from "@/components/CardNoticia.module.css";

export default function CardNoticia({ noticia }: { noticia: Noticia }) {
  return (
    <article className={styles.card}>
      <div className={styles.capa}>
        {/* Capa por URL arbitrária (spec v1), por isso <img> e não next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={noticia.capa} alt="" loading="lazy" width={1200} height={675} />
      </div>
      <div className={styles.conteudo}>
        <p className={styles.categoria}>{noticia.categoria}</p>
        <h3 className={styles.titulo}>
          <Link href={`/noticia/${noticia.slug}`} className={styles.link}>
            {noticia.titulo}
          </Link>
        </h3>
        <p className={styles.resumo}>{noticia.resumo}</p>
        <p className={styles.meta}>
          <time dateTime={noticia.publicadoEm}>{formatarData(noticia.publicadoEm)}</time>
          {" · "}
          {noticia.autor}
        </p>
      </div>
    </article>
  );
}

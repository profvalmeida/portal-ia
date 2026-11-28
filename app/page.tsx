import Link from "next/link";
import CardNoticia from "@/components/CardNoticia";
import { formatarData, listarPublicadas } from "@/lib/noticias";
import styles from "@/app/page.module.css";

export default async function Home() {
  const [manchete, ...ultimas] = await listarPublicadas();

  if (!manchete) {
    return (
      <div className="container">
        <p className={styles.vazio}>Nenhuma notícia publicada ainda.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="sr-only">Portal de Notícias</h1>

      <section aria-labelledby="manchete" className={styles.manchete}>
        <div className={styles.mancheteCapa}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={manchete.capa} alt="" width={1200} height={675} fetchPriority="high" />
        </div>
        <div className={styles.mancheteTexto}>
          <p className={styles.selo}>Última hora</p>
          <p className={styles.categoria}>{manchete.categoria}</p>
          <h2 id="manchete" className={styles.mancheteTitulo}>
            <Link href={`/noticia/${manchete.slug}`} className={styles.mancheteLink}>
              {manchete.titulo}
            </Link>
          </h2>
          <p className={styles.mancheteResumo}>{manchete.resumo}</p>
          <p className={styles.meta}>
            <time dateTime={manchete.publicadoEm}>{formatarData(manchete.publicadoEm)}</time>
            {" · "}
            {manchete.autor}
          </p>
        </div>
      </section>

      {ultimas.length > 0 && (
        <section aria-labelledby="ultimas" className={styles.ultimas}>
          <h2 id="ultimas" className={styles.secaoTitulo}>
            Últimas notícias
          </h2>
          <ul className={styles.grade}>
            {ultimas.map((noticia) => (
              <li key={noticia.slug}>
                <CardNoticia noticia={noticia} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

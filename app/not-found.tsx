import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/app/not-found.module.css";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <div className={`container ${styles.pagina}`}>
      <p className={styles.codigo}>Erro 404</p>
      <h1 className={styles.titulo}>Página não encontrada</h1>
      <p className={styles.texto}>
        O endereço pode estar errado ou a notícia não está mais disponível.
      </p>
      <Link href="/" className={styles.botao}>
        Voltar para o início
      </Link>
    </div>
  );
}

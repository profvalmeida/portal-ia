import type { Metadata } from "next";
import FormLogin from "@/app/login/FormLogin";
import styles from "@/app/login/login.module.css";

export const metadata: Metadata = { title: "Entrar" };

export default function PaginaLogin() {
  return (
    <div className={`container ${styles.pagina}`}>
      <div className={styles.cartao}>
        <h1 className={styles.titulo}>Entrar no painel</h1>
        <p className={styles.dica}>Acesso restrito aos autores do portal.</p>
        <FormLogin />
      </div>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { entrar, type EstadoLogin } from "@/app/login/actions";
import styles from "@/app/login/login.module.css";

export default function FormLogin() {
  const [estado, acao, pendente] = useActionState<EstadoLogin, FormData>(entrar, {});

  return (
    <form action={acao} className={styles.form}>
      {estado.mensagem && (
        <p id="erro-login" role="alert" className={styles.erro}>
          ⚠ {estado.mensagem}
        </p>
      )}
      <div className={styles.campo}>
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={estado.email}
          key={estado.email}
          aria-describedby={estado.mensagem ? "erro-login" : undefined}
        />
      </div>
      <div className={styles.campo}>
        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby={estado.mensagem ? "erro-login" : undefined}
        />
      </div>
      <button type="submit" className={styles.botao} disabled={pendente}>
        {pendente ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}

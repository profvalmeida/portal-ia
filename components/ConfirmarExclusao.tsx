"use client";

import { useEffect, useId, useRef, useState } from "react";
import { excluirNoticia } from "@/app/painel/actions";
import styles from "@/components/ConfirmarExclusao.module.css";

/** Botão de excluir que pede confirmação na própria página (sem window.confirm). */
export default function ConfirmarExclusao({ id, titulo }: { id: string; titulo: string }) {
  const [confirmando, setConfirmando] = useState(false);
  const botaoExcluir = useRef<HTMLButtonElement>(null);
  // Só devolve o foco depois de um "Cancelar", não na primeira renderização.
  const voltarFoco = useRef(false);
  const idPergunta = useId();

  useEffect(() => {
    if (!confirmando && voltarFoco.current) {
      voltarFoco.current = false;
      botaoExcluir.current?.focus();
    }
  }, [confirmando]);

  function cancelar() {
    voltarFoco.current = true;
    setConfirmando(false);
  }

  if (!confirmando) {
    return (
      <button
        ref={botaoExcluir}
        type="button"
        className={styles.excluir}
        onClick={() => setConfirmando(true)}
      >
        Excluir
      </button>
    );
  }

  return (
    <form
      action={excluirNoticia}
      className={styles.confirmacao}
      role="alertdialog"
      aria-label={`Confirmar exclusão de ${titulo}`}
      aria-describedby={idPergunta}
    >
      <input type="hidden" name="id" value={id} />
      <p id={idPergunta}>
        Excluir <strong>“{titulo}”</strong>? Isso não pode ser desfeito.
      </p>
      <div className={styles.botoes}>
        <button type="submit" className={styles.excluir} autoFocus>
          Sim, excluir
        </button>
        <button type="button" className={styles.cancelar} onClick={cancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

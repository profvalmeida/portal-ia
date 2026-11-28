"use client";

import { useActionState, useState } from "react";
import Markdown from "@/components/Markdown";
import { salvarNoticia, type CampoNoticia, type EstadoForm } from "@/app/painel/actions";
import type { Categoria, NoticiaPainel } from "@/lib/painel";
import styles from "@/components/FormNoticia.module.css";

type Props = {
  categorias: Categoria[];
  /** Ausente ao criar uma notícia nova. */
  noticia?: NoticiaPainel;
};

export default function FormNoticia({ categorias, noticia }: Props) {
  const [estado, acao, pendente] = useActionState<EstadoForm, FormData>(salvarNoticia, {});
  // Campos controlados: mantêm o que foi digitado quando a validação no servidor falha.
  const [valores, setValores] = useState<Record<CampoNoticia, string>>({
    titulo: noticia?.titulo ?? "",
    resumo: noticia?.resumo ?? "",
    corpo: noticia?.corpo ?? "",
    capa: noticia?.capa ?? "",
    categoriaId: noticia?.categoriaId ?? "",
  });
  const publicada = noticia?.status === "publicado";

  function mudar(campo: CampoNoticia) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValores((v) => ({ ...v, [campo]: e.target.value }));
  }

  /** `dica`: id de um texto de ajuda que sempre descreve o campo. */
  function erroDe(campo: CampoNoticia, dica?: string) {
    const erro = estado.erros?.[campo];
    const descricao = [dica, erro ? `erro-${campo}` : undefined].filter(Boolean).join(" ");
    return {
      "aria-invalid": erro ? true : undefined,
      "aria-describedby": descricao || undefined,
    };
  }

  function mensagemErro(campo: CampoNoticia) {
    const erro = estado.erros?.[campo];
    return erro ? (
      <p id={`erro-${campo}`} className={styles.erro}>
        {erro}
      </p>
    ) : null;
  }

  return (
    <div className={styles.grade}>
      <form action={acao} className={styles.form} noValidate>
        {noticia && <input type="hidden" name="id" value={noticia.id} />}

        {/* Live regions sempre no DOM (só o conteúdo muda), para o leitor de tela anunciar. */}
        <div role="status">
          {estado.ok && estado.mensagem && <p className={styles.avisoOk}>✓ {estado.mensagem}</p>}
        </div>
        <div role="alert">
          {!estado.ok && estado.mensagem && <p className={styles.avisoErro}>⚠ {estado.mensagem}</p>}
        </div>

        <div className={styles.campo}>
          <label htmlFor="titulo">Título</label>
          <input id="titulo" name="titulo" type="text" required maxLength={200}
            value={valores.titulo} onChange={mudar("titulo")} {...erroDe("titulo")} />
          {mensagemErro("titulo")}
        </div>

        <div className={styles.campo}>
          <label htmlFor="resumo">Resumo</label>
          <textarea id="resumo" name="resumo" rows={3} required maxLength={300}
            value={valores.resumo} onChange={mudar("resumo")} {...erroDe("resumo")} />
          {mensagemErro("resumo")}
        </div>

        <div className={styles.campo}>
          <label htmlFor="corpo">Corpo (Markdown)</label>
          <p className={styles.dica} id="dica-corpo">
            Use ## para títulos, **negrito**, *itálico*, listas com - e [links](https://…).
          </p>
          <textarea id="corpo" name="corpo" rows={16} required
            value={valores.corpo} onChange={mudar("corpo")} {...erroDe("corpo", "dica-corpo")} />
          {mensagemErro("corpo")}
        </div>

        <div className={styles.campo}>
          <label htmlFor="capa">URL da capa</label>
          <input id="capa" name="capa" type="url" required placeholder="https://"
            value={valores.capa} onChange={mudar("capa")} {...erroDe("capa")} />
          {mensagemErro("capa")}
        </div>

        <div className={styles.campo}>
          <label htmlFor="categoriaId">Categoria</label>
          <select id="categoriaId" name="categoriaId" required
            value={valores.categoriaId} onChange={mudar("categoriaId")} {...erroDe("categoriaId")}>
            <option value="">Escolha…</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
          {mensagemErro("categoriaId")}
        </div>

        <div className={styles.botoes}>
          {publicada ? (
            <>
              <button type="submit" name="acao" value="publicar" className={styles.primario} disabled={pendente}>
                Salvar alterações
              </button>
              <button type="submit" name="acao" value="rascunho" className={styles.secundario} disabled={pendente}>
                Salvar e despublicar
              </button>
            </>
          ) : (
            <>
              <button type="submit" name="acao" value="publicar" className={styles.primario} disabled={pendente}>
                Publicar
              </button>
              <button type="submit" name="acao" value="rascunho" className={styles.secundario} disabled={pendente}>
                Salvar rascunho
              </button>
            </>
          )}
          <span role="status">{pendente ? "Salvando…" : ""}</span>
        </div>
      </form>

      <section className={styles.previa} aria-labelledby="titulo-previa">
        <h2 id="titulo-previa" className={styles.previaRotulo}>
          Pré-visualização
        </h2>
        <p className={styles.previaTitulo}>{valores.titulo || "Sem título"}</p>
        {valores.resumo && <p className={styles.previaResumo}>{valores.resumo}</p>}
        {valores.corpo ? (
          <Markdown conteudo={valores.corpo} />
        ) : (
          <p className={styles.dica}>O corpo aparece aqui enquanto você escreve.</p>
        )}
      </section>
    </div>
  );
}

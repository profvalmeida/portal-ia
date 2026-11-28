import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import FormNoticia from "@/components/FormNoticia";
import { listarCategorias } from "@/lib/painel";
import styles from "@/app/painel/painel.module.css";

export const metadata: Metadata = { title: "Nova notícia" };

export default function PaginaNova() {
  return (
    <div className={`container ${styles.painel}`}>
      <Link href="/painel" className={styles.voltar}>
        ← Minhas notícias
      </Link>
      <h1 className={styles.titulo}>Nova notícia</h1>
      <Suspense fallback={<p className={styles.vazio}>Carregando…</p>}>
        <Formulario />
      </Suspense>
    </div>
  );
}

async function Formulario() {
  await connection();
  const categorias = await listarCategorias();
  return <FormNoticia categorias={categorias} />;
}

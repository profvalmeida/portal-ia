"use server";

import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { conferirSenha, gerarHashSenha } from "@/lib/senha";
import { criarSessao, encerrarSessao } from "@/lib/sessao";

export type EstadoLogin = {
  mensagem?: string;
  email?: string;
};

const MENSAGEM_FALHA = "E-mail ou senha incorretos.";

// Hash descartável: quando o e-mail não existe, a senha é conferida contra ele mesmo assim,
// para a resposta levar o mesmo tempo que uma senha errada.
let hashDescartavel: Promise<string> | undefined;

function texto(formData: FormData, campo: string): string {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor : "";
}

export async function entrar(_anterior: EstadoLogin, formData: FormData): Promise<EstadoLogin> {
  const email = texto(formData, "email").trim().toLowerCase();
  const senha = texto(formData, "senha");

  if (email === "" || senha === "") {
    return { mensagem: "Informe e-mail e senha.", email };
  }
  if (email.length > 320 || senha.length > 1024) {
    return { mensagem: MENSAGEM_FALHA, email };
  }

  const linhas = await sql`
    SELECT id::text AS id, senha_hash FROM users WHERE lower(email) = ${email}
  `;
  const usuario = linhas[0] as { id: string; senha_hash: string | null } | undefined;

  let ok: boolean;
  if (usuario?.senha_hash) {
    ok = await conferirSenha(senha, usuario.senha_hash);
  } else {
    hashDescartavel ??= gerarHashSenha("senha-descartavel");
    await conferirSenha(senha, await hashDescartavel);
    ok = false;
  }

  if (!ok || !usuario) {
    return { mensagem: MENSAGEM_FALHA, email };
  }

  await criarSessao(usuario.id);
  redirect("/painel");
}

export async function sair(): Promise<void> {
  await encerrarSessao();
  redirect("/login");
}

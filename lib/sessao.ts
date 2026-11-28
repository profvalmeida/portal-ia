// Sessões do painel: token aleatório no cookie, só o hash SHA-256 dele na tabela `sessions`.
// Só deve ser importado em código de servidor.
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

/** Mesmo nome usado em proxy.ts (que não importa este módulo, para não puxar o banco). */
export const COOKIE_SESSAO = "sessao";

const VALIDADE_MS = 7 * 24 * 60 * 60 * 1000;

export type UsuarioSessao = {
  /** bigint do Postgres, que o driver devolve como string. */
  id: string;
  nome: string;
  email: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Cria a sessão no banco e grava o token no cookie. Use só em Server Actions. */
export async function criarSessao(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiraEm = new Date(Date.now() + VALIDADE_MS);

  await sql`
    INSERT INTO sessions (token_hash, user_id, expira_em)
    VALUES (${hashToken(token)}, ${userId}, ${expiraEm.toISOString()})
  `;
  // Aproveita para limpar sessões vencidas deste usuário.
  await sql`DELETE FROM sessions WHERE user_id = ${userId} AND expira_em <= now()`;

  const loja = await cookies();
  loja.set(COOKIE_SESSAO, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    expires: expiraEm,
  });
}

/** Devolve o usuário da sessão atual, ou null se não houver sessão válida. */
export async function lerSessao(): Promise<UsuarioSessao | null> {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) return null;

  const linhas = await sql`
    SELECT u.id::text AS id, u.nome, u.email
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ${hashToken(token)} AND s.expira_em > now()
  `;
  return linhas.length > 0 ? (linhas[0] as UsuarioSessao) : null;
}

/** Apaga a sessão do banco e o cookie. Use só em Server Actions. */
export async function encerrarSessao(): Promise<void> {
  const loja = await cookies();
  const token = loja.get(COOKIE_SESSAO)?.value;
  if (token) {
    await sql`DELETE FROM sessions WHERE token_hash = ${hashToken(token)}`;
  }
  loja.delete(COOKIE_SESSAO);
}

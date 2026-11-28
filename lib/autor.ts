// O "autor atual" é o usuário da sessão. Sem sessão válida, manda para o login.
import { redirect } from "next/navigation";
import { lerSessao, type UsuarioSessao } from "@/lib/sessao";

export type Autor = UsuarioSessao;

export async function autorAtual(): Promise<Autor> {
  const usuario = await lerSessao();
  if (!usuario) redirect("/login");
  return usuario;
}

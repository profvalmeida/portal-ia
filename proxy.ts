// Barreira rápida do painel: sem cookie de sessão, vai para /login.
// A validação de verdade (token no banco, validade) fica em lib/autor.ts, em cada página e ação.
import { NextResponse, type NextRequest } from "next/server";

// Mesmo valor de COOKIE_SESSAO em lib/sessao.ts (não importado para não puxar o banco no proxy).
const COOKIE_SESSAO = "sessao";

export function proxy(request: NextRequest) {
  if (!request.cookies.has(COOKIE_SESSAO)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/painel/:path*",
};

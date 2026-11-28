// Hash de senha com scrypt (node:crypto). Também é importado por scripts/criar-usuario.mjs,
// por isso só usa node:crypto e sintaxe TypeScript que o Node consegue remover sozinho.
import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// Parâmetros recomendados pelo OWASP para scrypt (N=2^17, r=8, p=1).
const N = 131072;
const R = 8;
const P = 1;
const TAMANHO_CHAVE = 64;
const TAMANHO_SAL = 16;

function derivar(senha: string, sal: Buffer, n: number, r: number, p: number): Promise<Buffer> {
  // maxmem precisa cobrir 128 * N * r bytes, senão o Node recusa os parâmetros.
  const opcoes: ScryptOptions = { N: n, r, p, maxmem: 256 * n * r };
  return new Promise((resolve, reject) => {
    scrypt(senha.normalize("NFKC"), sal, TAMANHO_CHAVE, opcoes, (erro, chave) => {
      if (erro) reject(erro);
      else resolve(chave);
    });
  });
}

/** Gera o hash no formato `scrypt$N$r$p$sal$hash` (sal e hash em base64). */
export async function gerarHashSenha(senha: string): Promise<string> {
  const sal = randomBytes(TAMANHO_SAL);
  const chave = await derivar(senha, sal, N, R, P);
  return ["scrypt", N, R, P, sal.toString("base64"), chave.toString("base64")].join("$");
}

/** Confere a senha contra um hash salvo, comparando em tempo constante. */
export async function conferirSenha(senha: string, hashSalvo: string): Promise<boolean> {
  const partes = hashSalvo.split("$");
  if (partes.length !== 6 || partes[0] !== "scrypt") return false;
  const [n, r, p] = partes.slice(1, 4).map(Number);
  if (![n, r, p].every((v) => Number.isInteger(v) && v > 0)) return false;

  const sal = Buffer.from(partes[4], "base64");
  const esperado = Buffer.from(partes[5], "base64");
  if (esperado.length !== TAMANHO_CHAVE) return false;

  const chave = await derivar(senha, sal, n, r, p);
  return timingSafeEqual(chave, esperado);
}

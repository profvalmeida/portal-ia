// Cria um autor ou define a senha de um que já existe (o e-mail identifica o autor).
// Uso: SENHA='...' npm run user:create -- "Nome do Autor" email@exemplo.com
// A senha vem da variável SENHA para não ficar no histórico do shell nem na lista de processos.

import { neon } from "@neondatabase/serverless";
import { gerarHashSenha } from "../lib/senha.ts";

const [nome, emailBruto] = process.argv.slice(2).map((a) => a?.trim());
const email = emailBruto?.toLowerCase();
const senha = process.env.SENHA ?? "";

function falhar(mensagem) {
  console.error(mensagem);
  console.error('Uso: SENHA=\'...\' npm run user:create -- "Nome do Autor" email@exemplo.com');
  process.exit(1);
}

if (!process.env.DATABASE_URL) falhar("DATABASE_URL não definida. Confira o arquivo .env.");
if (!nome || !email) falhar("Informe o nome e o e-mail.");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) falhar(`E-mail inválido: ${email}`);
if (senha.length < 8) falhar("Defina a senha na variável SENHA, com pelo menos 8 caracteres.");

const sql = neon(process.env.DATABASE_URL);
const senhaHash = await gerarHashSenha(senha);

// Se o e-mail já existe, só troca a senha (o nome fica como está).
// xmax = 0 identifica linha recém-inserida (em vez de atualizada).
const [usuario] = await sql`
  INSERT INTO users (nome, email, senha_hash)
  VALUES (${nome}, ${email}, ${senhaHash})
  ON CONFLICT (email) DO UPDATE SET senha_hash = EXCLUDED.senha_hash
  RETURNING id::text AS id, nome, (xmax = 0) AS criado
`;

if (usuario.criado) {
  console.log(`Autor criado: ${usuario.nome} <${email}> (id ${usuario.id}).`);
} else {
  // Senha nova derruba as sessões abertas com a antiga.
  await sql`DELETE FROM sessions WHERE user_id = ${usuario.id}`;
  console.log(`Senha definida para ${usuario.nome} <${email}> (id ${usuario.id}); sessões antigas encerradas.`);
}

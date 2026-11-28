// Cria uma notícia como RASCUNHO da Ana (o login ainda não existe fora do site). Lê o JSON do stdin.
// Uso: echo '{"titulo":"…","resumo":"…","corpo":"…","categoria":"Cidades","capa":"https://…"}' | node --env-file=.env scripts/criar-noticia.mjs
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const n = JSON.parse(readFileSync(0, "utf8"));
for (const campo of ["titulo", "resumo", "corpo", "categoria", "capa"]) {
  if (typeof n[campo] !== "string" || !n[campo].trim()) {
    console.error(`Falta o campo ${campo}.`);
    process.exit(1);
  }
}

const slug = n.titulo.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
const sql = neon(process.env.DATABASE_URL);
const [novo] = await sql`
  INSERT INTO articles (slug, titulo, resumo, corpo, capa, categoria_id, autor_id, status)
  SELECT ${slug}, ${n.titulo}, ${n.resumo}, ${n.corpo}, ${n.capa}, c.id, u.id, 'rascunho'
  FROM categories c, users u
  WHERE c.nome = ${n.categoria} AND u.email = 'ana@example.com'
  RETURNING id::text AS id, slug`;

if (!novo) {
  console.error(`Categoria não encontrada: ${n.categoria}`);
  process.exit(1);
}
console.log(`Rascunho criado: id ${novo.id}, endereço /noticia/${novo.slug}`);

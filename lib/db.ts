// Só deve ser importado em código de servidor (Server Components, Server Actions, scripts).
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;

if (!url) {
  throw new Error("DATABASE_URL não definida. Confira o arquivo .env.");
}

/**
 * Consulta ao Neon via HTTP. Use sempre como template tag, que parametriza os valores:
 *
 *   const linhas = await sql`SELECT * FROM articles WHERE slug = ${slug}`;
 */
export const sql = neon(url);

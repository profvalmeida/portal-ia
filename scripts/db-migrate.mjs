// Apaga e recria o banco a partir dos arquivos db/*.sql, aplicados em ordem.
// Uso: npm run db:migrate (lê DATABASE_URL do .env).

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@neondatabase/serverless";

const TABELAS = ["users", "sessions", "categories", "articles"];

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pastaDb = path.join(raiz, "db");

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL não definida. Confira o arquivo .env.");
  process.exit(1);
}

// Client via WebSocket: aceita vários comandos SQL num único query(),
// o que permite aplicar cada arquivo .sql inteiro de uma vez.
const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  const arquivos = (await readdir(pastaDb)).filter((a) => /^\d+-.+\.sql$/.test(a)).sort();

  await client.query("BEGIN");

  console.log("Apagando tabelas...");
  await client.query(`DROP TABLE IF EXISTS ${[...TABELAS].reverse().join(", ")} CASCADE`);

  for (const arquivo of arquivos) {
    console.log(`Aplicando db/${arquivo}...`);
    await client.query(await readFile(path.join(pastaDb, arquivo), "utf8"));
  }

  await client.query("COMMIT");

  console.log("\nLinhas por tabela:");
  for (const tabela of TABELAS) {
    // Nomes vêm da constante acima, não de entrada externa.
    const { rows } = await client.query(`SELECT count(*)::int AS total FROM ${tabela}`);
    console.log(`  ${tabela.padEnd(10)} ${rows[0].total}`);
  }
} catch (erro) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("\nFalha na migração:", erro.message);
  process.exitCode = 1;
} finally {
  await client.end();
}

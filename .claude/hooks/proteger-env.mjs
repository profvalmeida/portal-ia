// Barra a edição dos arquivos de segredo (.env, .env.local…). O modelo .env.example pode.
import { readFileSync } from "node:fs";
import { basename } from "node:path";

const evento = JSON.parse(readFileSync(0, "utf8"));
const arquivo = String(evento.tool_input?.file_path ?? "");
const nome = basename(arquivo);

if (nome.startsWith(".env") && nome !== ".env.example") {
  console.error(`Bloqueado: ${nome} guarda segredos e não pode ser editado pelo Claude. Edite você mesmo.`);
  process.exit(2);
}

@AGENTS.md

# Portal de notícias

Spec completa em `docs/spec.md`; identidade visual em `docs/identidade.md` (referência visual: `docs/identidade.html`).

## Comandos
- `npm run dev` — servidor de desenvolvimento
- `npm run build` — tem que passar sem erros ao fim de cada etapa da spec
- `npm run lint` — ESLint

## Onde ficam as coisas
- Docs do Next.js desta versão: `node_modules/next/dist/docs/`
- Tokens de cor: `app/globals.css` (variáveis `--cor-*`)
- Leitura das notícias (do banco, com `use cache`): `lib/noticias.ts`; conexão em `lib/db.ts`
- Componentes compartilhados: `components/`
- Proteção de `/painel/*`: `proxy.ts` na raiz
- Painel do autor: `app/painel/`; o autor vem de `lib/autor.ts`, que lê a sessão (cookie e tabela `sessions`)
- Revisão: o subagente `revisor` (`.claude/agents/revisor.md`) confere o diff antes do commit
- Login em `lib/senha.ts`, `lib/sessao.ts` e `app/login/`; criar autor: `SENHA=… npm run user:create -- "Nome" email`
- O hook `.claude/hooks/proteger-env.mjs` barra a edição do `.env` (configurado em `.claude/settings.json`)
- Skill do portal: plugin local em `plugins/portal` (marketplace `.claude-plugin/marketplace.json`); `/portal:nova-noticia <tema>` cria um RASCUNHO pelo `scripts/criar-noticia.mjs`
- `DATABASE_URL` (Neon) em `.env`, nunca commitado; o modelo é o `.env.example`
- Esquema e dados em `db/*.sql`; `npm run db:migrate` apaga e recria as tabelas (só em desenvolvimento)

## Regras
- Trabalhar uma etapa da spec por vez, sem adiantar as próximas.
- CSS puro com CSS Modules; sem Tailwind nem bibliotecas de UI.
- SQL escrito à mão com consultas parametrizadas; sem ORM.
- Autenticação própria (`scrypt` + tabela `sessions`); sem bibliotecas de auth.
- Rascunhos nunca aparecem no site público; autor só mexe nas próprias notícias.
- Markdown do corpo sempre sanitizado antes de renderizar.

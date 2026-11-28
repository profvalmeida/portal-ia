# Spec — Portal de notícias

## Objetivo
Portal de notícias em Next.js (App Router, TypeScript, CSS puro com CSS Modules), banco Postgres no Neon
com SQL escrito à mão, painel do autor e login próprio, sem bibliotecas de autenticação.

## Páginas públicas
- `/`: manchete e últimas notícias
- `/noticia/[slug]`: notícia completa
- Página 404

## Painel do autor
- `/login` e logout
- `/painel`: minhas notícias, com filtro rascunho/publicado
- `/painel/nova` e `/painel/[id]/editar`: formulário com pré-visualização; salvar rascunho, publicar, despublicar
- Excluir notícia, com confirmação

## Regras
- Senha com hash `scrypt` (`node:crypto`). Sessão na tabela `sessions`, token aleatório em cookie
  `httpOnly`, `secure`, `sameSite=lax`, válido por 7 dias.
- `proxy.ts` protege `/painel/*`; sem login, redireciona para `/login`.
- Sem cadastro público: autores são criados por script (`npm run user:create`).
- Cada autor só edita, publica e exclui as próprias notícias.
- Rascunhos nunca aparecem no site público.
- Corpo em Markdown, sanitizado antes de renderizar. Capa por URL (sem upload na v1).
- Tabelas: `users`, `sessions`, `categories`, `articles` (status `rascunho` ou `publicado`).
- Esquema e dados de exemplo em `.sql` numerados na pasta `db/`, aplicados por `npm run db:migrate` (apaga e recria as tabelas: só pra desenvolvimento).

## Etapas
1. Base: projeto Next.js, layout (cabeçalho e rodapé), `globals.css`, `.env` com `DATABASE_URL`.
2. Páginas públicas só de leitura: home e notícia, com dados de exemplo num arquivo.
3. Banco: conexão com o Neon, migrações e seed; as páginas passam a ler do banco.
4. Login: hash de senha, sessões, login/logout, proxy e script de criação de autor.
5. Painel: criar, editar, publicar e excluir, com validação e checagem de dono.
6. Acabamento: 404, responsividade e revalidação ao publicar.
7. Deploy: Vercel + Neon de produção e teste de ponta a ponta.

Cada etapa termina com `npm run build` sem erros e verificação manual do que ela entrega.

---
paths:
  - "app/**/*.ts"
  - "app/**/*.tsx"
---
# Regras de TypeScript em app/
- Antes de usar uma API do Next, confira em `node_modules/next/dist/docs/`.
- Server Components por padrão; `"use client"` só quando precisar de interatividade.
- Imports internos pelo alias `@/`; nada de `any`.
- SQL escrito à mão e sempre parametrizado; nunca concatenar valores na query.
- Consultas públicas filtram `status = 'publicado'`; rascunho nunca vaza.
- Toda ação do painel confere a sessão e se a notícia é do autor logado.
- Valide os dados do formulário no servidor; Markdown sanitizado antes de renderizar.
- Sem bibliotecas de autenticação nem ORM; segredos só via `process.env`.

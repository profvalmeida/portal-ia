---
name: nova-noticia
description: Cria uma notícia nova do portal como rascunho, com título, resumo e corpo em Markdown, a partir de um tema. Use quando o autor pedir uma notícia nova.
argument-hint: "[tema da notícia]"
allowed-tools: Bash
---
Crie um rascunho de notícia do portal sobre: $ARGUMENTS

1. Escreva em português do Brasil, em tom jornalístico, sem inventar números, nomes de pessoas reais nem citações.
2. Monte um JSON com titulo (até 120 caracteres), resumo (até 200), corpo em Markdown (um subtítulo com ## e três parágrafos curtos), categoria (uma destas: Cidades, Economia, Esportes, Cultura, Educação) e capa (https://picsum.photos/seed/<uma palavra>/1200/675).
3. Na raiz do projeto, rode: echo '<json>' | node --env-file=.env scripts/criar-noticia.mjs
4. Conte ao autor o título, a categoria e o endereço. A notícia é só um rascunho: quem publica é o autor, no painel. Nunca publique sozinho.

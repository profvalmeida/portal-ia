---
paths:
  - "**/*.css"
---
# Regras de CSS
- CSS puro com CSS Modules (`*.module.css`); global só em `app/globals.css`.
- Cores sempre pelas variáveis `--cor-*`; nunca hex solto fora do `globals.css`.
- Espaçamentos na escala de 4 px: 4, 8, 12, 16, 24, 32, 48, 64.
- Tipos na escala 14/16/18/22/28/36/48 px; títulos em Newsreader, corpo em Roboto.
- Mobile-first, com quebras em 640, 768, 1024 e 1280 px; container de no máximo 1200 px.
- Foco visível: contorno 2 px `var(--cor-destaque)` com afastamento de 2 px.
- Transições de 200 ms, desligadas com `prefers-reduced-motion`.
- Contraste mínimo de 4.5:1; status nunca indicado só pela cor.

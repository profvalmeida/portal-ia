# Identidade visual — Portal de notícias

Estilo: editorial, minimalista (Swiss), conteúdo em primeiro lugar. Base gerada com a skill ui-ux-pro-max.

## Paleta (tokens em `globals.css`)
| Papel | Hex | Uso |
|---|---|---|
| Primária | `#B91C1C` | Marca, botões principais, selo "Última hora" |
| Primária hover | `#991B1B` | Hover/ativo da primária |
| Destaque/link | `#1E40AF` | Links e foco secundário |
| Fundo | `#FAFAF9` | Fundo da página |
| Superfície | `#FFFFFF` | Cards, formulários, cabeçalho |
| Texto | `#1C1917` | Títulos e corpo |
| Texto suave | `#57534E` | Datas, autor, legendas |
| Borda | `#E7E5E4` | Divisórias e contornos |
| Sucesso | `#15803D` | Selo "Publicado" |
| Aviso | `#B45309` | Selo "Rascunho" |
| Perigo | `#DC2626` | Excluir, erros de validação |

Todo texto sobre fundo atinge contraste mínimo de 4.5:1. Nada de cor como único indicador de status.

Nomes das variáveis CSS, os mesmos que estão no `docs/identidade.html`:
`--cor-primaria`, `--cor-primaria-hover`, `--cor-destaque`, `--cor-fundo`, `--cor-superficie`,
`--cor-texto`, `--cor-texto-suave`, `--cor-borda`, `--cor-sucesso`, `--cor-aviso` e `--cor-perigo`.

## Tipografia (Google Fonts)
- **Títulos:** Newsreader (serifada editorial), pesos 600 e 700.
- **Corpo e interface:** Roboto, pesos 400, 500 e 700.
- Escala: 14 / 16 (base) / 18 / 22 / 28 / 36 / 48 px. Manchete da home em 48 px (36 px no celular).
- Corpo da notícia em 18 px, altura de linha 1.7, largura máxima de 68 caracteres.

## Espaçamentos
- Escala de 4 px: 4, 8, 12, 16, 24, 32, 48, 64.
- Container com largura máxima de 1200 px e respiro lateral de 16 px (celular) / 24 px (desktop).
- Grade de notícias com espaço de 24 px; seções separadas por 48 px.
- Pontos de quebra: 640, 768, 1024 e 1280 px.

## Botões
- Altura mínima de 44 px, padding 12 × 20 px, borda arredondada de 6 px, Roboto 500 em 16 px.
- **Primário:** fundo `#B91C1C`, texto `#FFFFFF`; hover `#991B1B`.
- **Secundário:** fundo `#FFFFFF`, borda 1 px `#E7E5E4`, texto `#1C1917`; hover com fundo `#F5F5F4`.
- **Perigo:** fundo `#DC2626`, texto `#FFFFFF`; sempre com confirmação antes de excluir.
- Transição de 200 ms; foco visível com contorno 2 px `#1E40AF` e afastamento de 2 px.
- Desabilitado: opacidade 0.5 e cursor `not-allowed`; carregando mostra texto "Salvando…".

## Cards de notícia
- Fundo `#FFFFFF`, borda 1 px `#E7E5E4`, raio de 8 px, sem sombra em repouso.
- Capa no topo em proporção 16:9, `object-fit: cover`, espaço reservado para evitar salto de layout.
- Conteúdo com padding de 16 px: categoria (Roboto 12 px, maiúsculas, `#B91C1C`),
  título (Newsreader 22 px), resumo (2 linhas) e data/autor em `#57534E`.
- Hover: sombra leve `0 4px 12px rgba(0,0,0,0.08)` e título sublinhado, em 200 ms.
- Card inteiro clicável pelo link do título; respeitar `prefers-reduced-motion`.

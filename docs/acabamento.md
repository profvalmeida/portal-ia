# Acabamento — problemas encontrados no teste pelo navegador

Teste feito em 28/11/2026 com o servidor de produção (`npm run start`) e o autor ana@example.com.

## 1. Categoria se perde quando o formulário volta com erro

**Passos**
1. Entrar no painel e abrir "+ Nova notícia" (`/painel/nova`).
2. Preencher Título, Resumo e Corpo; escolher a Categoria "Educação".
3. Deixar a "URL da capa" vazia e clicar em "Publicar".

**Esperado:** aparece o erro da capa, e todos os campos, inclusive a Categoria, continuam com o que foi preenchido.

**Aconteceu:** aparece "⚠ Confira os campos destacados." e "Informe a URL da capa.". Título, Resumo e Corpo continuam preenchidos, mas a Categoria volta para "Escolha…".

## 2. Nome dos campos repetido na edição logo depois de criar

**Passos**
1. Criar e publicar uma notícia em `/painel/nova`.
2. Na página para onde o sistema leva (`/painel/<id>/editar?criada=1`), ver como o leitor de tela anuncia os campos (por exemplo, pela árvore de acessibilidade).

**Esperado:** cada campo tem o nome do seu rótulo uma vez só ("Título", "Resumo"…), como quando se abre `/painel/<id>/editar` direto.

**Aconteceu:** os nomes saem duplicados: "Título Título", "Resumo Resumo", "Corpo (Markdown) Corpo (Markdown)", "URL da capa URL da capa", "Categoria Categoria".

## 3. Título da aba errado no 404 do painel

**Passos**
1. Logado como ana@example.com, abrir `/painel/1/editar` (notícia de outro autor).

**Esperado:** a página 404, com o título da aba indicando que a notícia não foi encontrada, como acontece no site público ("Notícia não encontrada | Portal de Notícias").

**Aconteceu:** o conteúdo é o 404, mas a aba continua com "Editar notícia | Portal de Notícias".

## 4. Falta o favicon

**Passos**
1. Abrir qualquer página (por exemplo, `/`) e olhar o console do navegador.

**Esperado:** nenhum erro no console.

**Aconteceu:** `Failed to load resource: 404 (Not Found) @ /favicon.ico`.

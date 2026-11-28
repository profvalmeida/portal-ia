-- Dados de exemplo, tirados de lib/noticias.ts (etapa 2).

INSERT INTO categories (nome, slug) VALUES
  ('Cidades',  'cidades'),
  ('Economia', 'economia'),
  ('Esportes', 'esportes'),
  ('Cultura',  'cultura'),
  ('Educação', 'educacao');

-- Autores sem senha: a senha é definida na etapa 4.
INSERT INTO users (nome, email, senha_hash) VALUES
  ('Ana Souza',    'ana@example.com',    NULL),
  ('Carlos Lima',  'carlos@example.com', NULL),
  ('Marina Costa', 'marina@example.com', NULL);

INSERT INTO articles (slug, titulo, resumo, corpo, capa, categoria_id, autor_id, status, publicado_em)
SELECT d.slug, d.titulo, d.resumo, d.corpo, d.capa, c.id, u.id, 'publicado', d.publicado_em::timestamptz
FROM (VALUES
  (
    'chuvas-fortes-atingem-litoral-paulista',
    'Chuvas fortes atingem o litoral paulista e Defesa Civil emite alerta',
    'Volume acumulado passou de 200 mm em 24 horas em algumas cidades; moradores de áreas de risco foram orientados a deixar suas casas.',
    $corpo$A Defesa Civil do estado emitiu alerta máximo para o litoral norte de São Paulo depois que o volume de chuva passou de **200 mm em 24 horas** em pelo menos três cidades.

## Áreas de risco

Equipes percorreram bairros em encostas durante a madrugada. Segundo o órgão, cerca de 1.200 pessoas foram levadas para abrigos temporários em escolas e ginásios.

- Rodovias com interdição parcial em quatro pontos
- Aulas suspensas na rede municipal de duas cidades
- Abrigos recebem doações de água, colchões e roupas

> "A orientação é clara: quem mora em área de risco deve sair agora, sem esperar o deslizamento", disse o coordenador regional.

A previsão indica que a chuva deve perder força a partir de quinta-feira. Informações atualizadas estão no [site da Defesa Civil](https://www.defesacivil.sp.gov.br).$corpo$,
    'https://picsum.photos/seed/chuvas-litoral/1200/675',
    'cidades',
    'ana@example.com',
    '2026-11-24T08:30:00-03:00'
  ),
  (
    'startup-brasileira-capta-investimento-agricultura',
    'Startup brasileira capta R$ 80 milhões para levar sensores ao campo',
    'Empresa de Campinas usa sensores de baixo custo para medir umidade do solo e quer chegar a 5 mil propriedades até o fim de 2027.',
    $corpo$Uma startup de Campinas anunciou nesta segunda-feira a captação de **R$ 80 milhões** em uma rodada liderada por fundos nacionais.

## Como funciona

Os sensores ficam enterrados na lavoura e enviam leituras de umidade e temperatura a cada 15 minutos. Um aplicativo cruza esses dados com a previsão do tempo e sugere quando irrigar.

A empresa afirma que produtores atendidos reduziram em média *30% do consumo de água* na última safra.

## Próximos passos

O dinheiro será usado para ampliar a fábrica e abrir escritórios no Centro-Oeste. A meta é chegar a 5 mil propriedades até dezembro de 2027.$corpo$,
    'https://picsum.photos/seed/sensores-campo/1200/675',
    'economia',
    'carlos@example.com',
    '2026-11-23T14:10:00-03:00'
  ),
  (
    'selecao-feminina-vence-amistoso',
    'Seleção feminina vence amistoso e embala preparação para o torneio',
    'Com dois gols no segundo tempo, time virou a partida diante de 30 mil torcedores e manteve a sequência invicta no ano.',
    $corpo$A seleção brasileira feminina venceu por 2 a 1 o amistoso disputado no sábado à noite e chegou ao oitavo jogo sem derrota em 2026.

Depois de sair atrás no placar ainda no primeiro tempo, o time voltou do intervalo com duas mudanças e virou o jogo em dez minutos.

## Destaques da partida

- Gol de empate de cabeça, após escanteio, aos 12 minutos
- Virada em contra-ataque rápido aos 22 minutos
- Goleira fez duas defesas difíceis nos acréscimos

A comissão técnica deve divulgar a lista final para o torneio na próxima semana.$corpo$,
    'https://picsum.photos/seed/selecao-feminina/1200/675',
    'esportes',
    'marina@example.com',
    '2026-11-22T21:45:00-03:00'
  ),
  (
    'festival-literario-anuncia-programacao',
    'Festival literário anuncia programação com 40 autores convidados',
    'Evento gratuito acontece em março, com mesas sobre literatura indígena, quadrinhos e oficinas de escrita para estudantes.',
    $corpo$A organização do festival literário divulgou a programação da próxima edição, que reúne **40 autores** de seis países.

As mesas acontecem em praças e bibliotecas do centro histórico, todas com entrada gratuita. Pela primeira vez, haverá uma tenda dedicada a quadrinhos e outra a autores indígenas.

## Oficinas

Estudantes da rede pública poderão se inscrever em oficinas de escrita criativa, poesia e roteiro. As vagas são limitadas e a inscrição abre em janeiro.$corpo$,
    'https://picsum.photos/seed/festival-literario/1200/675',
    'cultura',
    'ana@example.com',
    '2026-11-21T10:00:00-03:00'
  ),
  (
    'nova-linha-de-metro-comeca-testes',
    'Nova linha de metrô começa testes com trens sem passageiros',
    'Operação assistida deve durar dois meses; previsão é que as cinco primeiras estações abram ao público no primeiro semestre.',
    $corpo$Os primeiros trens da nova linha de metrô começaram a circular nesta sexta-feira em fase de testes, ainda sem passageiros.

Durante dois meses, as composições vão percorrer o trecho de 9 km para validar sinalização, freios e portas de plataforma.

## Cronograma

1. Testes sem passageiros até janeiro
2. Operação assistida em horário reduzido
3. Abertura das cinco primeiras estações no primeiro semestre

A companhia estima que a linha vai transportar 300 mil pessoas por dia quando estiver completa.$corpo$,
    'https://picsum.photos/seed/metro-testes/1200/675',
    'cidades',
    'carlos@example.com',
    '2026-11-20T07:15:00-03:00'
  ),
  (
    'pesquisa-aponta-aumento-leitura-jovens',
    'Pesquisa aponta aumento da leitura entre jovens de 15 a 24 anos',
    'Levantamento nacional mostra que a média de livros lidos por ano subiu pela primeira vez em uma década nessa faixa etária.',
    $corpo$Um levantamento nacional divulgado nesta quinta-feira indica que jovens de 15 a 24 anos estão lendo mais. A média passou de 4,1 para **5,3 livros por ano**.

## O que explica a alta

Os pesquisadores citam clubes de leitura em escolas, recomendações em redes sociais e a ampliação de bibliotecas comunitárias.

> "É a primeira alta consistente em dez anos, e ela vem justamente da faixa que mais preocupava", afirmou a coordenadora do estudo.

O relatório completo deve ser publicado em dezembro.$corpo$,
    'https://picsum.photos/seed/leitura-jovens/1200/675',
    'educacao',
    'marina@example.com',
    '2026-11-19T16:20:00-03:00'
  )
) AS d (slug, titulo, resumo, corpo, capa, categoria_slug, autor_email, publicado_em)
JOIN categories c ON c.slug = d.categoria_slug
JOIN users u ON u.email = d.autor_email;

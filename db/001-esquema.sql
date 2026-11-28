-- Esquema do portal: autores, sessões, categorias e notícias.

CREATE TABLE users (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome        text NOT NULL,
  email       text NOT NULL UNIQUE,
  -- Vazio (NULL ou '') enquanto o autor não tiver senha definida.
  senha_hash  text,
  criado_em   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
  -- Só o hash do token fica no banco; o token em si vai no cookie.
  token_hash  text PRIMARY KEY,
  user_id     bigint NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  expira_em   timestamptz NOT NULL,
  criado_em   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX sessions_user_id_idx ON sessions (user_id);

CREATE TABLE categories (
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome  text NOT NULL UNIQUE,
  slug  text NOT NULL UNIQUE
);

CREATE TABLE articles (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug          text NOT NULL UNIQUE,
  titulo        text NOT NULL,
  resumo        text NOT NULL,
  corpo         text NOT NULL,
  capa          text NOT NULL,
  categoria_id  bigint NOT NULL REFERENCES categories (id),
  autor_id      bigint NOT NULL REFERENCES users (id),
  status        text NOT NULL DEFAULT 'rascunho'
                CHECK (status IN ('rascunho', 'publicado')),
  publicado_em  timestamptz,
  criado_em     timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now(),
  -- Notícia publicada precisa ter data de publicação.
  CHECK (status = 'rascunho' OR publicado_em IS NOT NULL)
);

CREATE INDEX articles_publicadas_idx ON articles (publicado_em DESC) WHERE status = 'publicado';
CREATE INDEX articles_autor_id_idx ON articles (autor_id);
CREATE INDEX articles_categoria_id_idx ON articles (categoria_id);

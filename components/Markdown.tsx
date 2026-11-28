import type { ReactNode } from "react";
import styles from "@/components/Markdown.module.css";

/*
 * Renderizador de Markdown restrito e seguro.
 * Sanitização: o texto nunca vira HTML cru — tudo vira elemento React (o React escapa
 * o conteúdo), não há dangerouslySetInnerHTML, e links só aceitam http(s) ou caminho
 * relativo. Suporta: ## e ### títulos, parágrafos, listas (- e 1.), citações (>),
 * **negrito**, *itálico* e [texto](url).
 */

type Bloco =
  | { tipo: "titulo"; nivel: 2 | 3; texto: string }
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "citacao"; texto: string }
  | { tipo: "lista"; ordenada: boolean; itens: string[] };

function urlSegura(url: string): string | null {
  const limpa = url.trim();
  if (limpa.startsWith("/") && !limpa.startsWith("//")) return limpa;
  try {
    const u = new URL(limpa);
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}

const padraoInline = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

function inline(texto: string): ReactNode[] {
  const nos: ReactNode[] = [];
  let ultimo = 0;
  let chave = 0;
  for (const m of texto.matchAll(padraoInline)) {
    const inicio = m.index ?? 0;
    if (inicio > ultimo) nos.push(texto.slice(ultimo, inicio));
    if (m[1] !== undefined) {
      nos.push(<strong key={chave++}>{inline(m[1])}</strong>);
    } else if (m[2] !== undefined) {
      nos.push(<em key={chave++}>{inline(m[2])}</em>);
    } else {
      const href = urlSegura(m[4]);
      const externo = href !== null && !href.startsWith("/");
      nos.push(
        href ? (
          <a
            key={chave++}
            href={href}
            {...(externo ? { rel: "noopener noreferrer nofollow", target: "_blank" } : {})}
          >
            {m[3]}
          </a>
        ) : (
          m[3]
        ),
      );
    }
    ultimo = inicio + m[0].length;
  }
  if (ultimo < texto.length) nos.push(texto.slice(ultimo));
  return nos;
}

function parse(markdown: string): Bloco[] {
  const blocos: Bloco[] = [];
  const linhas = markdown.replace(/\r\n?/g, "\n").split("\n");
  let i = 0;
  while (i < linhas.length) {
    const linha = linhas[i].trim();
    if (linha === "") {
      i++;
      continue;
    }
    const titulo = /^(#{2,3})\s+(.+)$/.exec(linha);
    if (titulo) {
      blocos.push({ tipo: "titulo", nivel: titulo[1].length === 2 ? 2 : 3, texto: titulo[2] });
      i++;
      continue;
    }
    const ehItem = (l: string) => /^[-*]\s+/.test(l);
    const ehItemOrdenado = (l: string) => /^\d+\.\s+/.test(l);
    if (ehItem(linha) || ehItemOrdenado(linha)) {
      const ordenada = ehItemOrdenado(linha);
      const teste = ordenada ? ehItemOrdenado : ehItem;
      const itens: string[] = [];
      while (i < linhas.length && teste(linhas[i].trim())) {
        itens.push(linhas[i].trim().replace(/^([-*]|\d+\.)\s+/, ""));
        i++;
      }
      blocos.push({ tipo: "lista", ordenada, itens });
      continue;
    }
    if (linha.startsWith(">")) {
      const partes: string[] = [];
      while (i < linhas.length && linhas[i].trim().startsWith(">")) {
        partes.push(linhas[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocos.push({ tipo: "citacao", texto: partes.join(" ") });
      continue;
    }
    const partes: string[] = [];
    while (i < linhas.length) {
      const l = linhas[i].trim();
      if (l === "" || /^#{2,3}\s/.test(l) || ehItem(l) || ehItemOrdenado(l) || l.startsWith(">")) break;
      partes.push(l);
      i++;
    }
    blocos.push({ tipo: "paragrafo", texto: partes.join(" ") });
  }
  return blocos;
}

export default function Markdown({ conteudo }: { conteudo: string }) {
  return (
    <div className={styles.markdown}>
      {parse(conteudo).map((bloco, i) => {
        switch (bloco.tipo) {
          case "titulo":
            return bloco.nivel === 2 ? (
              <h2 key={i}>{inline(bloco.texto)}</h2>
            ) : (
              <h3 key={i}>{inline(bloco.texto)}</h3>
            );
          case "citacao":
            return (
              <blockquote key={i}>
                <p>{inline(bloco.texto)}</p>
              </blockquote>
            );
          case "lista": {
            const itens = bloco.itens.map((item, j) => <li key={j}>{inline(item)}</li>);
            return bloco.ordenada ? <ol key={i}>{itens}</ol> : <ul key={i}>{itens}</ul>;
          }
          default:
            return <p key={i}>{inline(bloco.texto)}</p>;
        }
      })}
    </div>
  );
}

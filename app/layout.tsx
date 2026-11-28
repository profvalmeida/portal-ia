import type { Metadata } from "next";
import { Newsreader, Roboto } from "next/font/google";
import Link from "next/link";
import "@/app/globals.css";
import styles from "@/app/layout.module.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--fonte-newsreader",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--fonte-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portal de Notícias",
    template: "%s | Portal de Notícias",
  },
  description: "Notícias do Brasil e do mundo, com apuração e contexto.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${newsreader.variable} ${roboto.variable}`}>
      <body>
        <a href="#conteudo" className={styles.pular}>
          Pular para o conteúdo
        </a>
        <header className={styles.cabecalho}>
          <div className={`container ${styles.cabecalhoInterno}`}>
            <Link href="/" className={styles.marca}>
              Portal de Notícias
            </Link>
            <nav aria-label="Principal">
              <ul className={styles.nav}>
                <li>
                  <Link href="/">Início</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        <main id="conteudo" className={styles.principal}>
          {children}
        </main>
        <footer className={styles.rodape}>
          <div className={`container ${styles.rodapeInterno}`}>
            <p className={styles.rodapeMarca}>Portal de Notícias</p>
            <p>Jornalismo independente, com apuração e contexto.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

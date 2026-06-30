import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Meu Blog Next.js",
    template: "%s | Meu Blog Next.js",
  },
  description:
    "Blog construído com Next.js 15, App Router, Server Components e SEO dinâmico.",
  metadataBase: new URL("https://seu-projeto.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <a href="/" className="logo">
            Meu Blog
          </a>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Criado com Next.js 15 — App Router</p>
        </footer>
      </body>
    </html>
  );
}

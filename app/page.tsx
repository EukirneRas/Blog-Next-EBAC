import Link from "next/link";
import type { Metadata } from "next";
import { getArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Início",
  description:
    "Confira os artigos mais recentes sobre Next.js 15, App Router, SSR, SSG e boas práticas de SEO.",
};

export default async function HomePage() {
  const artigos = await getArtigos();

  return (
    <>
      <h1 className="page-titulo">Artigos</h1>
      <p className="page-subtitulo">
        Conteúdos sobre Next.js 15, App Router e boas práticas de desenvolvimento.
      </p>

      <ul className="lista-artigos">
        {artigos.map((artigo) => (
          <li key={artigo.id} className="card-artigo">
            <h2>
              <Link href={`/artigos/${artigo.slug}`}>{artigo.titulo}</Link>
            </h2>
            <p className="meta">
              {artigo.autor} ·{" "}
              {new Date(artigo.dataPublicacao).toLocaleDateString("pt-BR")}
            </p>
            <p className="resumo">{artigo.resumo}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

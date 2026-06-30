import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getArtigos, getArtigoBySlug } from "@/lib/artigos";

interface ArtigoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const artigos = await getArtigos();
  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: ArtigoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artigo = await getArtigoBySlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "O artigo solicitado não foi encontrado.",
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.resumo,
    authors: [{ name: artigo.autor }],
    openGraph: {
      title: artigo.titulo,
      description: artigo.resumo,
      type: "article",
      publishedTime: artigo.dataPublicacao,
      authors: [artigo.autor],
    },
    twitter: {
      card: "summary_large_image",
      title: artigo.titulo,
      description: artigo.resumo,
    },
  };
}

export default async function ArtigoPage({ params }: ArtigoPageProps) {
  const { slug } = await params;
  const artigo = await getArtigoBySlug(slug);

  if (!artigo) {
    notFound();
  }

  const paragrafos = artigo.conteudo.split("\n\n");

  return (
    <article>
      <Link href="/" className="voltar-link">
        ← Voltar para a lista de artigos
      </Link>

      <header className="artigo-header">
        <h1 className="page-titulo">{artigo.titulo}</h1>
        <p className="meta">
          Por {artigo.autor} ·{" "}
          {new Date(artigo.dataPublicacao).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </header>

      <div className="artigo-conteudo">
        {paragrafos.map((paragrafo, index) => (
          <p key={index}>{paragrafo}</p>
        ))}
      </div>
    </article>
  );
}

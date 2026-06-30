import artigosData from "@/data/artigos.json";

export interface Artigo {
  id: number;
  titulo: string;
  slug: string;
  autor: string;
  dataPublicacao: string;
  resumo: string;
  conteudo: string;
}


export async function getArtigos(): Promise<Artigo[]> {
  return artigosData as Artigo[];
}

export async function getArtigoBySlug(slug: string): Promise<Artigo | undefined> {
  const artigos = await getArtigos();
  return artigos.find((artigo) => artigo.slug === slug);
}

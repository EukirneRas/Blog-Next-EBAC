import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="page-titulo">Artigo não encontrado</h1>
      <p className="page-subtitulo">
        O artigo que você está procurando não existe ou foi removido.
      </p>
      <Link href="/" className="voltar-link">
        ← Voltar para a lista de artigos
      </Link>
    </div>
  );
}

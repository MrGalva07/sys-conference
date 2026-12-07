import Link from "next/link";

type Props = {
  titulo: string;
  subtitulo?: string;
};

export default function CabecalhoPagina({ titulo, subtitulo }: Props) {
  return (
    <header className="mb-6">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <span aria-hidden="true">‹</span> Início
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">{titulo}</h1>
      {subtitulo && <p className="mt-1 text-sm text-slate-600">{subtitulo}</p>}
    </header>
  );
}
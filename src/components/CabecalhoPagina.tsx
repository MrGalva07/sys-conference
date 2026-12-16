import Link from "next/link";

type Props = {
  titulo: string;
  subtitulo?: string;
  voltarHref?: string;
  voltarTexto?: string;
};

export default function CabecalhoPagina({
  titulo,
  subtitulo,
  voltarHref = "/",
  voltarTexto = "Início",
}: Props) {
  return (
    <header className="mb-6">
      <Link
        href={voltarHref}
        className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-slate-300 hover:text-neon"
      >
        <span aria-hidden="true">‹</span> {voltarTexto}
      </Link>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">{titulo}</h1>
      {subtitulo && <p className="mt-1 text-sm text-slate-300">{subtitulo}</p>}
    </header>
  );
}
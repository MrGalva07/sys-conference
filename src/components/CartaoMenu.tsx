import Link from "next/link";

type Props = {
  href: string;
  titulo: string;
  descricao: string;
  protegido?: boolean;
};

export default function CartaoMenu({ href, titulo, descricao, protegido }: Props) {
  return (
    <Link
      href={href}
      className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-grafite-600 bg-grafite-800 p-5 transition hover:border-neon hover:shadow-neon active:scale-[0.99]"
    >
      <div>
        <h2 className="text-lg font-semibold text-white">{titulo}</h2>
        <p className="mt-1 text-sm text-slate-300">{descricao}</p>
        {protegido && (
          <span className="mt-2 inline-block rounded-full bg-grafite-700 px-2 py-0.5 text-xs font-medium text-neon-soft">
            Requer login
          </span>
        )}
      </div>
      <span
        aria-hidden="true"
        className="text-2xl text-neon transition group-hover:translate-x-1"
      >
        ›
      </span>
    </Link>
  );
}
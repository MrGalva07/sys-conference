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
      className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 active:scale-[0.99]"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{titulo}</h2>
        <p className="mt-1 text-sm text-slate-600">{descricao}</p>
        {protegido && (
          <span className="mt-2 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            Requer login
          </span>
        )}
      </div>
      <span
        aria-hidden="true"
        className="text-2xl text-slate-400 transition group-hover:translate-x-1"
      >
        ›
      </span>
    </Link>
  );
}
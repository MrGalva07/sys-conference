import CabecalhoPagina from "../../components/CabecalhoPagina";

export default function NaoLevantadas() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <CabecalhoPagina titulo="Lojas não levantadas" />
      <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600">
        Em construção.
      </p>
    </main>
  );
}
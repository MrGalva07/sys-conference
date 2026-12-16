import CabecalhoPagina from "../../components/CabecalhoPagina";
import { exigirAdmin } from "../../server/auth/sessao";
import { listarNaoLevantadas } from "../../server/lojas/consulta";
import { ROTULO_PISO } from "../../lib/luc";
import FormularioNaoLevantada from "./FormularioNaoLevantada";
import CartaoBranco from "../../components/CartaoBranco";

export default async function NaoLevantadas() {
  await exigirAdmin();
  const lojas = await listarNaoLevantadas();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <CabecalhoPagina
        titulo="Lojas não levantadas"
        subtitulo="Registre e consulte as lojas pendentes."
      />

      <section aria-labelledby="titulo-form" className="max-w-md">
        <h2 id="titulo-form" className="mb-3 text-lg font-semibold">
          Novo registro
        </h2>
        <CartaoBranco>
  <FormularioNaoLevantada />
</CartaoBranco>
      </section>

      <section aria-labelledby="titulo-lista" className="mt-10">
        <h2 id="titulo-lista" className="mb-3 text-lg font-semibold">
          Registradas ({lojas.length})
        </h2>

        {lojas.length === 0 ? (
          <p className="rounded-xl border border-dashed border-grafite-600 p-6 text-sm text-slate-300">
            Nenhuma loja não levantada registrada ainda.
          </p>
        ) : (
          <>
            <ul className="space-y-2 md:hidden">
              {lojas.map((l) => (
                <li
                  key={l.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm"
                >
                  <p className="font-semibold">{l.nome}</p>
                  <p className="mt-1 text-sm text-slate-600">
                    Etapa {l.etapa} · Piso {ROTULO_PISO[l.piso]}
                  </p>
                  <p className="text-sm text-slate-600">
                    LUC: {ROTULO_PISO[l.lucCategoria]} {l.lucComplemento}
                  </p>
                  <p className="mt-2 text-sm">
                    <span className="font-medium">Motivo:</span> {l.motivo}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Loja</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Piso</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Etapa</th>
                    <th scope="col" className="px-4 py-3 font-semibold">LUC</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Motivo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {lojas.map((l) => (
                    <tr key={l.id}>
                      <td className="px-4 py-3">{l.nome}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{ROTULO_PISO[l.piso]}</td>
                      <td className="px-4 py-3">{l.etapa}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {ROTULO_PISO[l.lucCategoria]} {l.lucComplemento}
                      </td>
                      <td className="px-4 py-3">{l.motivo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
import { notFound } from "next/navigation";
import CabecalhoPagina from "../../../components/CabecalhoPagina";
import { exigirAdmin } from "../../../server/auth/sessao";
import { listarLevantadasPorEtapa } from "../../../server/lojas/consulta";
import { ETAPAS, ROTULO_PISO } from "../../../lib/luc";

type Props = { params: Promise<{ etapa: string }> };

export default async function PainelEtapa({ params }: Props) {
  await exigirAdmin();

  const { etapa: etapaTexto } = await params;
  const etapa = Number(etapaTexto);
  if (!(ETAPAS as readonly number[]).includes(etapa)) notFound();

  const lojas = await listarLevantadasPorEtapa(etapa);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <CabecalhoPagina
        titulo={`Etapa ${etapa}`}
        subtitulo={`Total: ${lojas.length} ${lojas.length === 1 ? "loja cadastrada" : "lojas cadastradas"}`}
        voltarHref="/painel"
        voltarTexto="Painel"
      />

      {lojas.length === 0 ? (
        <p className="rounded-xl border border-dashed border-grafite-600 p-6 text-sm text-slate-300">
          Nenhuma loja levantada nesta etapa ainda.
        </p>
      ) : (
        <>
          {/* Celular: cartões */}
          <ul className="space-y-2 md:hidden">
            {lojas.map((loja) => (
              <li
                key={loja.id}
                className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm"
              >
                <p className="font-semibold">{loja.nome}</p>
                <p className="mt-1 text-sm text-slate-600">
                  LUC: {ROTULO_PISO[loja.lucCategoria]} {loja.lucComplemento}
                </p>
              </li>
            ))}
          </ul>

          {/* Telas maiores: tabela */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Loja
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    LUC
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {lojas.map((loja) => (
                  <tr key={loja.id}>
                    <td className="px-4 py-3">{loja.nome}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {ROTULO_PISO[loja.lucCategoria]} {loja.lucComplemento}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
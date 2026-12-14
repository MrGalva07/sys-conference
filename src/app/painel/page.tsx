import CabecalhoPagina from "../../components/CabecalhoPagina";
import CartaoMenu from "../../components/CartaoMenu";
import { exigirAdmin } from "../../server/auth/sessao";
import { contarLevantadasPorEtapa } from "../../server/lojas/consulta";
import { ETAPAS } from "../../lib/luc";

export default async function Painel() {
  await exigirAdmin();
  const contagem = await contarLevantadasPorEtapa();

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <CabecalhoPagina titulo="Painel" subtitulo="Lojas levantadas por etapa." />
      <nav aria-label="Etapas" className="grid gap-3 sm:grid-cols-2">
        {ETAPAS.map((n) => {
          const total = contagem[n] ?? 0;
          return (
            <CartaoMenu
              key={n}
              href={`/painel/${n}`}
              titulo={`Etapa ${n}`}
              descricao={total === 1 ? "1 loja levantada" : `${total} lojas levantadas`}
            />
          );
        })}
      </nav>
    </main>
  );
}
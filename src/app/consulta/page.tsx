import CabecalhoPagina from "../../components/CabecalhoPagina";
import CartaoBranco from "../../components/CartaoBranco";
import FormularioConsulta from "./FormularioConsulta";

export default function Consulta() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <CabecalhoPagina titulo="Consulta rápida" />
      <CartaoBranco>
        <FormularioConsulta />
      </CartaoBranco>
    </main>
  );
}
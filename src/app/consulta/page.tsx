import CabecalhoPagina from "../../components/CabecalhoPagina";
import FormularioConsulta from "./FormularioConsulta";

export default function Consulta() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <CabecalhoPagina titulo="Consulta rápida" />
      <FormularioConsulta />
    </main>
  );
}


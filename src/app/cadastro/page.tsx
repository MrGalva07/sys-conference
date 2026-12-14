import CabecalhoPagina from "../../components/CabecalhoPagina";
import { exigirAdmin } from "../../server/auth/sessao";
import FormularioCadastro from "./FormularioCadastro";

export default async function Cadastro() {
  await exigirAdmin();

  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <CabecalhoPagina titulo="Cadastro" subtitulo="Lojas levantadas." />
      <FormularioCadastro />
    </main>
  );
}
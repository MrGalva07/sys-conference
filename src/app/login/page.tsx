import CabecalhoPagina from "../../components/CabecalhoPagina";
import CartaoBranco from "../../components/CartaoBranco";
import FormularioLogin from "./FormularioLogin";

export default function Login() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-8">
      <CabecalhoPagina titulo="Entrar" subtitulo="Acesso do administrador." />
      <CartaoBranco>
        <FormularioLogin />
      </CartaoBranco>
    </main>
  );
}
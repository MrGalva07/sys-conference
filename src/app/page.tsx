import CartaoMenu from "../components/CartaoMenu";

export default function Inicio() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 py-8 sm:py-14">
      <header className="mb-8">
        <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded-full bg-neon" />
        <h1 className="text-3xl font-bold tracking-tight text-white">Controle de Lojas</h1>
        <p className="mt-2 text-slate-300">Levantamento e conferência por etapa.</p>
      </header>

      <nav aria-label="Áreas do sistema" className="grid gap-3 sm:grid-cols-2">
        <CartaoMenu
          href="/cadastro"
          titulo="Cadastro"
          descricao="Registrar lojas levantadas."
          protegido
        />
        <CartaoMenu
          href="/painel"
          titulo="Painel"
          descricao="Ver as lojas levantadas por etapa."
          protegido
        />
        <CartaoMenu
          href="/consulta"
          titulo="Consulta rápida"
          descricao="Verificar se uma loja já está no banco."
        />
        <CartaoMenu
          href="/nao-levantadas"
          titulo="Lojas não levantadas"
          descricao="Registrar e ver as lojas pendentes."
          protegido
        />
      </nav>
    </main>
  );
}
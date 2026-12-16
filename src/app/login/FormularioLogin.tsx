"use client";

import { useActionState } from "react";
import { entrar, type EstadoLogin } from "../../actions/auth";

const inicial: EstadoLogin = {};

export default function FormularioLogin() {
  const [estado, acao, pendente] = useActionState(entrar, inicial);

  return (
    <form action={acao} className="space-y-4">
      <div>
        <label htmlFor="usuario" className="mb-1 block text-sm font-medium">
          Usuário
        </label>
        <input
          id="usuario"
          name="usuario"
          type="text"
          autoComplete="username"
          required
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base"
        />
      </div>
      <div>
        <label htmlFor="senha" className="mb-1 block text-sm font-medium">
          Senha
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base"
        />
      </div>

      {estado.erro && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {estado.erro}
        </p>
      )}

      <button
        type="submit"
        disabled={pendente}
        className="min-h-12 w-full rounded-xl bg-neon text-base font-semibold text-grafite-950 hover:bg-neon-soft disabled:opacity-60"
      >
        {pendente ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
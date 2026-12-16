"use client";

import { useActionState, useEffect, useRef } from "react";
import { cadastrarNaoLevantada, type EstadoNaoLevantada } from "../../actions/lojas";
import { ETAPAS, PISOS, ROTULO_PISO } from "../../lib/luc";

const inicial: EstadoNaoLevantada = { chave: 0 };
const campo =
  "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base";

export default function FormularioNaoLevantada() {
  const [estado, acao, pendente] = useActionState(cadastrarNaoLevantada, inicial);
  const nomeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (estado.sucesso) nomeRef.current?.focus();
  }, [estado]);

  const erros = estado.erros ?? {};
  const v = estado.valores;

  return (
    <form action={acao} className="space-y-4" noValidate>
      {estado.sucesso && (
        <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">
          {estado.mensagem}
        </p>
      )}
      {!estado.sucesso && estado.mensagem && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {estado.mensagem}
        </p>
      )}

      <div>
        <label htmlFor="nome" className="mb-1 block text-sm font-medium">
          Nome da loja
        </label>
        <input
          ref={nomeRef}
          id="nome"
          name="nome"
          type="text"
          autoComplete="off"
          defaultValue={v?.nome ?? ""}
          className={campo}
        />
        {erros.nome && <p className="mt-1 text-sm text-red-700">{erros.nome}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="piso" className="mb-1 block text-sm font-medium">
            Piso
          </label>
          <select id="piso" name="piso" defaultValue={v?.piso ?? ""} className={campo}>
            <option value="">Selecione</option>
            {PISOS.map((p) => (
              <option key={p} value={p}>
                {ROTULO_PISO[p]}
              </option>
            ))}
          </select>
          {erros.piso && <p className="mt-1 text-sm text-red-700">{erros.piso}</p>}
        </div>

        <div>
          <label htmlFor="etapa" className="mb-1 block text-sm font-medium">
            Etapa
          </label>
          <select id="etapa" name="etapa" defaultValue={v?.etapa ?? ""} className={campo}>
            <option value="">Selecione</option>
            {ETAPAS.map((n) => (
              <option key={n} value={n}>
                Etapa {n}
              </option>
            ))}
          </select>
          {erros.etapa && <p className="mt-1 text-sm text-red-700">{erros.etapa}</p>}
        </div>
      </div>

      <fieldset>
        <legend className="mb-1 block text-sm font-medium">LUC</legend>
        <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <div>
            <label htmlFor="lucCategoria" className="sr-only">
              Categoria do LUC
            </label>
            <select
              id="lucCategoria"
              name="lucCategoria"
              defaultValue={v?.lucCategoria ?? ""}
              className={campo}
            >
              <option value="">Categoria</option>
              {PISOS.map((p) => (
                <option key={p} value={p}>
                  {ROTULO_PISO[p]}
                </option>
              ))}
            </select>
            {erros.lucCategoria && (
              <p className="mt-1 text-sm text-red-700">{erros.lucCategoria}</p>
            )}
          </div>
          <div>
            <label htmlFor="lucComplemento" className="sr-only">
              Complemento do LUC
            </label>
            <input
              id="lucComplemento"
              name="lucComplemento"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="Ex.: 15, 25A, 12/3"
              defaultValue={v?.lucComplemento ?? ""}
              className={campo}
            />
            {erros.lucComplemento && (
              <p className="mt-1 text-sm text-red-700">{erros.lucComplemento}</p>
            )}
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="motivo" className="mb-1 block text-sm font-medium">
          Motivo
        </label>
        <textarea
          id="motivo"
          name="motivo"
          rows={3}
          defaultValue={v?.motivo ?? ""}
          placeholder="Por que a loja não foi levantada?"
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
        />
        {erros.motivo && <p className="mt-1 text-sm text-red-700">{erros.motivo}</p>}
      </div>

      <button
        type="submit"
        disabled={pendente}
        className="min-h-12 w-full rounded-xl bg-neon text-base font-semibold text-grafite-950 hover:bg-neon-soft disabled:opacity-60"
      >
        {pendente ? "Salvando..." : "Registrar"}
      </button>
    </form>
  );
}
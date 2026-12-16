"use client";

import { useState } from "react";
import { ETAPAS, PISOS, ROTULO_PISO } from "../../lib/luc";

type Resultado = "presente" | "ausente" | "erro" | null;

const campo =
  "min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base";

export default function FormularioConsulta() {
  const [categoria, setCategoria] = useState("");
  const [complemento, setComplemento] = useState("");
  const [etapa, setEtapa] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [resultado, setResultado] = useState<Resultado>(null);
  const [aviso, setAviso] = useState("");

  async function consultar(e: React.FormEvent) {
    e.preventDefault();
    setResultado(null);
    setAviso("");

    if (!categoria || !complemento.trim() || !etapa) {
      setAviso("Preencha o LUC completo e a etapa.");
      return;
    }

    setCarregando(true);
    try {
      const resp = await fetch("/api/consulta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lucCategoria: categoria,
          lucComplemento: complemento,
          etapa,
        }),
      });
      if (!resp.ok) {
        setResultado("erro");
        return;
      }
      const dados: { presente?: boolean } = await resp.json();
      if (typeof dados.presente !== "boolean") {
        setResultado("erro");
        return;
      }
      setResultado(dados.presente ? "presente" : "ausente");
    } catch {
      setResultado("erro");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form onSubmit={consultar} className="space-y-4" noValidate>
      <fieldset>
        <legend className="mb-1 block text-sm font-medium">LUC</legend>
        <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <div>
            <label htmlFor="categoria" className="sr-only">
              Categoria do LUC
            </label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className={campo}
            >
              <option value="">Categoria</option>
              {PISOS.map((p) => (
                <option key={p} value={p}>
                  {ROTULO_PISO[p]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="complemento" className="sr-only">
              Complemento do LUC
            </label>
            <input
              id="complemento"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="Ex.: 15, 25A, 12/3"
              value={complemento}
              onChange={(e) => setComplemento(e.target.value)}
              className={campo}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="etapa" className="mb-1 block text-sm font-medium">
          Etapa
        </label>
        <select
          id="etapa"
          value={etapa}
          onChange={(e) => setEtapa(e.target.value)}
          className={campo}
        >
          <option value="">Selecione</option>
          {ETAPAS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={carregando}
        className="min-h-12 w-full rounded-xl bg-neon text-base font-semibold text-grafite-950 hover:bg-neon-soft disabled:opacity-60"
      >
        {carregando ? "Consultando..." : "Consultar"}
      </button>

      <div aria-live="polite">
        {aviso && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{aviso}</p>}
        {resultado === "presente" && (
          <p className="rounded-xl bg-green-50 p-4 text-center text-lg font-semibold text-green-800">
            Loja presente no banco
          </p>
        )}
        {resultado === "ausente" && (
          <p className="rounded-xl bg-slate-100 p-4 text-center text-lg font-semibold text-slate-800">
            Loja não presente
          </p>
        )}
        {resultado === "erro" && (
          <p className="rounded-xl bg-red-50 p-4 text-center text-sm text-red-700">
            Não foi possível consultar agora. Tente novamente.
          </p>
        )}
      </div>
    </form>
  );
}
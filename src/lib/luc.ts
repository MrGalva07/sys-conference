export const PISOS = ["BV_L2", "PC_L1"] as const;
export type Piso = (typeof PISOS)[number];

// O banco guarda BV_L2 e PC_L1; a tela mostra BV\L2 e PC\L1.
export const ROTULO_PISO: Record<Piso, string> = {
  BV_L2: "BV\\L2",
  PC_L1: "PC\\L1",
};

export const ETAPAS = [1, 2, 3, 4, 5] as const;

// Remove espaços nas pontas e converte para maiúsculas.
// Símbolos e espaços internos são preservados.
export function normalizarComplemento(valor: string): string {
  return valor.trim().toUpperCase();
}
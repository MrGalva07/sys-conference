import { prisma } from "../db";
import type { Piso } from "../../lib/luc";

type Busca = { lucCategoria: Piso; lucComplemento: string; etapa: number };

const TENTATIVAS = 3;
const ESPERA_MS = 1500;

function esperar(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// Considera TODAS as lojas (levantadas e não levantadas): sem filtro de situação.
// Retorna só um booleano. Se o banco falhar, LANÇA erro (nunca devolve "false").
export async function lojaExiste(busca: Busca): Promise<boolean> {
  let ultimoErro: unknown;
  for (let i = 0; i < TENTATIVAS; i++) {
    try {
      const achou = await prisma.loja.findFirst({
        where: {
          lucCategoria: busca.lucCategoria,
          lucComplemento: busca.lucComplemento,
          etapa: busca.etapa,
        },
        select: { id: true },
      });
      return achou !== null;
    } catch (e) {
      ultimoErro = e;
      if (i < TENTATIVAS - 1) await esperar(ESPERA_MS);
    }
  }
  throw ultimoErro;
}
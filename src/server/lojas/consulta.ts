import { prisma } from "../db";

export type LojaListada = {
  id: number;
  nome: string;
  lucCategoria: "BV_L2" | "PC_L1";
  lucComplemento: string;
};

// Somente lojas LEVANTADAS, ordenadas pelo nome (pt-BR, sem distinguir acento/caixa).
export async function listarLevantadasPorEtapa(etapa: number): Promise<LojaListada[]> {
  const lojas = await prisma.loja.findMany({
    where: { situacao: "LEVANTADA", etapa },
    select: { id: true, nome: true, lucCategoria: true, lucComplemento: true },
  });
  return lojas.sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }),
  );
}

// Quantidade de lojas levantadas em cada etapa.
export async function contarLevantadasPorEtapa(): Promise<Record<number, number>> {
  const grupos = await prisma.loja.groupBy({
    by: ["etapa"],
    where: { situacao: "LEVANTADA" },
    _count: { _all: true },
  });
  const contagem: Record<number, number> = {};
  for (const g of grupos) contagem[g.etapa] = g._count._all;
  return contagem;
}
export type NaoLevantadaListada = {
  id: number;
  nome: string;
  piso: "BV_L2" | "PC_L1";
  etapa: number;
  lucCategoria: "BV_L2" | "PC_L1";
  lucComplemento: string;
  motivo: string;
};

export async function listarNaoLevantadas(): Promise<NaoLevantadaListada[]> {
  const lojas = await prisma.loja.findMany({
    where: { situacao: "NAO_LEVANTADA" },
    select: {
      id: true,
      nome: true,
      piso: true,
      etapa: true,
      lucCategoria: true,
      lucComplemento: true,
      motivo: true,
    },
  });
  return lojas
    .filter((l) => l.piso !== null && l.motivo !== null)
    .map((l) => ({ ...l, piso: l.piso!, motivo: l.motivo! }))
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }));
}
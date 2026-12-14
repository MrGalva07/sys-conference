import { Prisma } from "@prisma/client";
import { prisma } from "../db";
import type { DadosLevantada } from "../../lib/validacao";

export type ResultadoCadastro =
  | { tipo: "ok" }
  | { tipo: "duplicado" }
  | { tipo: "erro" };

export async function criarLojaLevantada(
  dados: DadosLevantada,
): Promise<ResultadoCadastro> {
  try {
    await prisma.loja.create({
      data: {
        situacao: "LEVANTADA",
        nome: dados.nome,
        etapa: dados.etapa,
        lucCategoria: dados.lucCategoria,
        lucComplemento: dados.lucComplemento,
      },
    });
    return { tipo: "ok" };
  } catch (e) {
    // P2002 = violação da unicidade do LUC, garantida pelo banco.
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { tipo: "duplicado" };
    }
    // Registra só o tipo do erro, nunca a mensagem completa.
    console.error("Falha ao cadastrar loja:", e instanceof Error ? e.name : "desconhecido");
    return { tipo: "erro" };
  }
}
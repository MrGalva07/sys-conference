"use server";

import { exigirAdmin } from "../server/auth/sessao";
import { cadastroLevantadaSchema } from "../lib/validacao";
import { criarLojaLevantada } from "../server/lojas/cadastro";
import { revalidatePath } from "next/cache";
import { cadastroNaoLevantadaSchema } from "../lib/validacao";
import { criarLojaNaoLevantada } from "../server/lojas/cadastro";

export type EstadoCadastro = {
  chave: number; 
  sucesso?: boolean;
  mensagem?: string;
  erros?: Record<string, string>;
  valores?: {
    nome: string;
    etapa: string;
    lucCategoria: string;
    lucComplemento: string;
  };
};

export async function cadastrarLevantada(
  _anterior: EstadoCadastro,
  formData: FormData,
): Promise<EstadoCadastro> {
  // Proteção no servidor: sem sessão, redireciona para o login.
  await exigirAdmin();

  const valores = {
    nome: String(formData.get("nome") ?? ""),
    etapa: String(formData.get("etapa") ?? ""),
    lucCategoria: String(formData.get("lucCategoria") ?? ""),
    lucComplemento: String(formData.get("lucComplemento") ?? ""),
  };

  const resultado = cadastroLevantadaSchema.safeParse(valores);
  if (!resultado.success) {
    const erros: Record<string, string> = {};
    for (const problema of resultado.error.issues) {
      const campo = String(problema.path[0] ?? "geral");
      if (!erros[campo]) erros[campo] = problema.message;
    }
    return { chave: Date.now(), erros, valores };
  }

  const salvo = await criarLojaLevantada(resultado.data);

  if (salvo.tipo === "duplicado") {
    return {
      chave: Date.now(),
      mensagem: "Este LUC já está cadastrado.",
      erros: { lucComplemento: "LUC já cadastrado." },
      valores,
    };
  }
  if (salvo.tipo === "erro") {
    return {
      chave: Date.now(),
      mensagem: "Não foi possível salvar agora. Tente novamente.",
      valores,
    };
  }

  return {
    chave: Date.now(),
    sucesso: true,
    mensagem: `Loja "${resultado.data.nome}" cadastrada.`,
  };
}
export type EstadoNaoLevantada = {
  chave: number;
  sucesso?: boolean;
  mensagem?: string;
  erros?: Record<string, string>;
  valores?: {
    nome: string;
    piso: string;
    etapa: string;
    lucCategoria: string;
    lucComplemento: string;
    motivo: string;
  };
};

export async function cadastrarNaoLevantada(
  _anterior: EstadoNaoLevantada,
  formData: FormData,
): Promise<EstadoNaoLevantada> {
  await exigirAdmin();

  const valores = {
    nome: String(formData.get("nome") ?? ""),
    piso: String(formData.get("piso") ?? ""),
    etapa: String(formData.get("etapa") ?? ""),
    lucCategoria: String(formData.get("lucCategoria") ?? ""),
    lucComplemento: String(formData.get("lucComplemento") ?? ""),
    motivo: String(formData.get("motivo") ?? ""),
  };

  const resultado = cadastroNaoLevantadaSchema.safeParse(valores);
  if (!resultado.success) {
    const erros: Record<string, string> = {};
    for (const problema of resultado.error.issues) {
      const campo = String(problema.path[0] ?? "geral");
      if (!erros[campo]) erros[campo] = problema.message;
    }
    return { chave: Date.now(), erros, valores };
  }

  const salvo = await criarLojaNaoLevantada(resultado.data);

  if (salvo.tipo === "duplicado") {
    return {
      chave: Date.now(),
      mensagem: "Este LUC já está cadastrado.",
      erros: { lucComplemento: "LUC já cadastrado." },
      valores,
    };
  }
  if (salvo.tipo === "erro") {
    return {
      chave: Date.now(),
      mensagem: "Não foi possível salvar agora. Tente novamente.",
      valores,
    };
  }

  revalidatePath("/nao-levantadas");
  return {
    chave: Date.now(),
    sucesso: true,
    mensagem: `Loja "${resultado.data.nome}" registrada como não levantada.`,
  };
}
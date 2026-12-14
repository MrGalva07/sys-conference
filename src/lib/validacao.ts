import { z } from "zod";
import { ETAPAS, PISOS, normalizarComplemento } from "./luc";

export const cadastroLevantadaSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Informe o nome da loja.")
    .max(120, "Nome muito longo (máximo 120 caracteres)."),
  etapa: z.coerce
    .number({ error: "Selecione a etapa." })
    .int("Selecione a etapa.")
    .min(ETAPAS[0], "Selecione a etapa.")
    .max(ETAPAS[ETAPAS.length - 1], "Selecione a etapa."),
  lucCategoria: z.enum(PISOS, { error: "Selecione a categoria do LUC." }),
  lucComplemento: z
    .string()
    .transform(normalizarComplemento)
    .pipe(
      z
        .string()
        .min(1, "Informe o complemento do LUC.")
        .max(30, "Complemento muito longo (máximo 30 caracteres)."),
    ),
});

export type DadosLevantada = z.infer<typeof cadastroLevantadaSchema>;

export const consultaSchema = z.object({
  lucCategoria: z.enum(PISOS, { error: "Selecione a categoria do LUC." }),
  lucComplemento: z
    .string()
    .transform(normalizarComplemento)
    .pipe(
      z
        .string()
        .min(1, "Informe o complemento do LUC.")
        .max(30, "Complemento muito longo."),
    ),
  etapa: z.coerce
    .number({ error: "Selecione a etapa." })
    .int("Selecione a etapa.")
    .min(ETAPAS[0], "Selecione a etapa.")
    .max(ETAPAS[ETAPAS.length - 1], "Selecione a etapa."),
});

export const cadastroNaoLevantadaSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Informe o nome da loja.")
    .max(120, "Nome muito longo (máximo 120 caracteres)."),
  piso: z.enum(PISOS, { error: "Selecione o piso." }),
  etapa: z.coerce
    .number({ error: "Selecione a etapa." })
    .int("Selecione a etapa.")
    .min(ETAPAS[0], "Selecione a etapa.")
    .max(ETAPAS[ETAPAS.length - 1], "Selecione a etapa."),
  lucCategoria: z.enum(PISOS, { error: "Selecione a categoria do LUC." }),
  lucComplemento: z
    .string()
    .transform(normalizarComplemento)
    .pipe(
      z
        .string()
        .min(1, "Informe o complemento do LUC.")
        .max(30, "Complemento muito longo (máximo 30 caracteres)."),
    ),
  motivo: z
    .string()
    .trim()
    .min(1, "Informe o motivo.")
    .max(500, "Motivo muito longo (máximo 500 caracteres)."),
});

export type DadosNaoLevantada = z.infer<typeof cadastroNaoLevantadaSchema>;

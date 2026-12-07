-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Situacao" AS ENUM ('LEVANTADA', 'NAO_LEVANTADA');

-- CreateEnum
CREATE TYPE "Piso" AS ENUM ('BV_L2', 'PC_L1');

-- CreateTable
CREATE TABLE "lojas" (
    "id" SERIAL NOT NULL,
    "situacao" "Situacao" NOT NULL,
    "nome" TEXT NOT NULL,
    "etapa" INTEGER NOT NULL,
    "lucCategoria" "Piso" NOT NULL,
    "lucComplemento" TEXT NOT NULL,
    "piso" "Piso",
    "motivo" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lojas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "administrador" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "usuario" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "administrador_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "lojas_situacao_etapa_nome_idx" ON "lojas"("situacao", "etapa", "nome");

-- CreateIndex
CREATE UNIQUE INDEX "lojas_lucCategoria_lucComplemento_key" ON "lojas"("lucCategoria", "lucComplemento");

-- CreateIndex
CREATE UNIQUE INDEX "administrador_usuario_key" ON "administrador"("usuario");

-- Restrições de integridade (o Prisma não as declara no schema)

ALTER TABLE "lojas" ADD CONSTRAINT "lojas_etapa_check"
  CHECK ("etapa" BETWEEN 1 AND 5);

ALTER TABLE "lojas" ADD CONSTRAINT "lojas_nome_check"
  CHECK (btrim("nome") <> '');

-- O complemento deve estar sem espaços nas pontas, em maiúsculas e não vazio
ALTER TABLE "lojas" ADD CONSTRAINT "lojas_complemento_check"
  CHECK (
    "lucComplemento" <> ''
    AND "lucComplemento" = btrim("lucComplemento")
    AND "lucComplemento" = upper("lucComplemento")
  );

-- LEVANTADA não tem piso nem motivo; NAO_LEVANTADA exige os dois
ALTER TABLE "lojas" ADD CONSTRAINT "lojas_situacao_check"
  CHECK (
    ("situacao" = 'LEVANTADA' AND "piso" IS NULL AND "motivo" IS NULL)
    OR
    ("situacao" = 'NAO_LEVANTADA' AND "piso" IS NOT NULL
      AND "motivo" IS NOT NULL AND btrim("motivo") <> '')
  );

-- Só pode existir um administrador
ALTER TABLE "administrador" ADD CONSTRAINT "administrador_id_check"
  CHECK ("id" = 1);
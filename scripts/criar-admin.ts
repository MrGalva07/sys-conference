import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/server/db";

async function main() {
  const usuario = process.env.ADMIN_USUARIO?.trim();
  const senha = process.env.ADMIN_SENHA;

  if (!usuario || !senha) {
    throw new Error("Defina ADMIN_USUARIO e ADMIN_SENHA ao rodar o script.");
  }
  if (senha.length < 10) {
    throw new Error("A senha deve ter pelo menos 10 caracteres.");
  }

  const senhaHash = await bcrypt.hash(senha, 12);

  await prisma.administrador.upsert({
    where: { id: 1 },
    update: { usuario, senhaHash },
    create: { id: 1, usuario, senhaHash },
  });

  console.log("Administrador criado/atualizado:", usuario);
}

main()
  .catch((e) => console.error("ERRO:", e instanceof Error ? e.message : e))
  .finally(() => prisma.$disconnect());
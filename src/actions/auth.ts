"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "../server/db";
import { criarSessao, encerrarSessao } from "../server/auth/sessao";

export type EstadoLogin = { erro?: string };

// Hash falso para gastar o mesmo tempo quando o usuário não existe.
const HASH_FALSO =
  "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5G5q5q5q5q5q5q5q5q5q5q5q5q5q5qa";

export async function entrar(
  _anterior: EstadoLogin,
  formData: FormData,
): Promise<EstadoLogin> {
  const usuario = String(formData.get("usuario") ?? "").trim();
  const senha = String(formData.get("senha") ?? "");

  if (!usuario || !senha || usuario.length > 100 || senha.length > 200) {
    return { erro: "Usuário ou senha inválidos." };
  }

  try {
    const admin = await prisma.administrador.findUnique({ where: { id: 1 } });
    const usuarioOk = admin?.usuario === usuario;
    const senhaOk = await bcrypt.compare(
      senha,
      usuarioOk && admin ? admin.senhaHash : HASH_FALSO,
    );

    if (!usuarioOk || !senhaOk) {
      return { erro: "Usuário ou senha inválidos." };
    }
    await criarSessao();
  } catch {
    return { erro: "Não foi possível entrar agora. Tente novamente." };
  }

  redirect("/");
}

export async function sair() {
  await encerrarSessao();
  redirect("/");
}
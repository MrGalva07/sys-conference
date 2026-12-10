import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const NOME_COOKIE = "sessao_admin";
const DURACAO_SEGUNDOS = 60 * 60 * 8; // 8 horas

function chave() {
  const segredo = process.env.SESSION_SECRET;
  if (!segredo || segredo.length < 32) {
    throw new Error("SESSION_SECRET ausente ou curto demais.");
  }
  return new TextEncoder().encode(segredo);
}

export async function criarSessao() {
  const token = await new SignJWT({ admin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${DURACAO_SEGUNDOS}s`)
    .sign(chave());

  const jar = await cookies();
  jar.set(NOME_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACAO_SEGUNDOS,
  });
}

export async function encerrarSessao() {
  const jar = await cookies();
  jar.delete(NOME_COOKIE);
}

export async function temSessao(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(NOME_COOKIE)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, chave(), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

// Chamar em TODA página e ação protegida.
export async function exigirAdmin() {
  if (!(await temSessao())) redirect("/login");
}
import { NextResponse } from "next/server";
import { consultaSchema } from "../../../lib/validacao";
import { lojaExiste } from "../../../server/lojas/verificar";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let corpo: unknown;
  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const dados = consultaSchema.safeParse(corpo);
  if (!dados.success) {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  try {
    const presente = await lojaExiste(dados.data);
    return NextResponse.json(
      { presente },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    // Falha do banco: erro explícito, nunca "não presente".
    return NextResponse.json(
      { erro: "Não foi possível consultar agora." },
      { status: 503 },
    );
  }
}
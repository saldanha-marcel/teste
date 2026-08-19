import { NextResponse } from "next/server"
import { simulations } from "@/fake-db"

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { id } = params
  const data = simulations.get(id as string)

  if (!data) {
    return NextResponse.json(
      { error: "Simulação não encontrada." },
      { status: 404 }
    )
  }

  return NextResponse.json(data)
}
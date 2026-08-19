import { NextResponse } from "next/server"
import { contempladasRepo } from "@/lib/repositories/contempladas.repository"

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json()
  const data = await contempladasRepo.update(params.id, body)
  return NextResponse.json(data)
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await contempladasRepo.delete(params.id)
  return NextResponse.json({ ok: true })
}
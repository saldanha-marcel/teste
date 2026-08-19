import { NextResponse } from "next/server"
import { contempladasRepo } from "@/lib/repositories/contempladas.repository"

export async function GET() {
  const data = await contempladasRepo.findAll()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const data = await contempladasRepo.create(body)
  return NextResponse.json(data)
}
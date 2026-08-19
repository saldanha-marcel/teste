// lib/repositories/contempladas.repository.ts

import { prisma } from "../prisma"
import { CartaContemplada } from "@/prisma/generated/prisma"
import { cartasContempladas as seed } from "@/lib/contempladas-data"

// ── Tipos de entrada ────────────────────────────────────────────────────────
export type CreateCartaInput = Omit<CartaContemplada, "id" | "createdAt" | "updatedAt" | "ordem">
export type UpdateCartaInput = Partial<Omit<CartaContemplada, "id" | "createdAt" | "updatedAt">>

// ── Interface do repositório (contrato) ─────────────────────────────────────
export interface IContempladaRepository {
  findAll(): Promise<CartaContemplada[]>
  findById(id: string): Promise<CartaContemplada | null>
  create(data: CreateCartaInput): Promise<CartaContemplada>
  update(id: string, data: UpdateCartaInput): Promise<CartaContemplada>
  delete(id: string): Promise<void>
  reorder(id: string, novaOrdem: number): Promise<void>
}

// ── Implementação Prisma ─────────────────────────────────────────────────────
export class PrismaContempladaRepository implements IContempladaRepository {
  async findAll() {
    return prisma.cartaContemplada.findMany({
      orderBy: [{ destaque: "desc" }, { ordem: "asc" }],
    })
  }

  async findById(id: string) {
    return prisma.cartaContemplada.findUnique({ where: { id } })
  }

  async create(data: CreateCartaInput) {
    const ultima = await prisma.cartaContemplada.findFirst({
      orderBy: { ordem: "desc" },
    })
    const ordem = ultima ? ultima.ordem + 1 : 1

    // Remove campos gerenciados pelo Prisma antes de enviar
    const { updatedAt: _u, ordem: _o, ...rest } = data as CreateCartaInput & {
      updatedAt?: unknown
      ordem?: unknown
    }

    return prisma.cartaContemplada.create({
      data: { ...rest, ordem },
    })
  }

  async update(id: string, data: UpdateCartaInput) {
    // Remove campos que o Prisma gerencia automaticamente
    const { updatedAt: _u, ordem: _o, ...rest } = data as UpdateCartaInput & {
      updatedAt?: unknown
    }

    return prisma.cartaContemplada.update({ where: { id }, data: rest })
  }

  async delete(id: string) {
    await prisma.cartaContemplada.delete({ where: { id } })
  }

  async reorder(id: string, novaOrdem: number) {
    await prisma.cartaContemplada.update({ where: { id }, data: { ordem: novaOrdem } })
  }
}

// ── Implementação mock (para desenvolvimento sem banco) ──────────────────────
let _store: CartaContemplada[] = (seed as CartaContemplada[]).map((c, i) => ({
  ...c,
  ordem: i + 1,
  updatedAt: new Date(),
}))

export class MockContempladaRepository implements IContempladaRepository {
  async findAll() {
    return [..._store].sort((a, b) => {
      if (a.destaque && !b.destaque) return -1
      if (!a.destaque && b.destaque) return 1
      return a.ordem - b.ordem
    })
  }

  async findById(id: string) {
    return _store.find((c) => c.id === id) ?? null
  }

  async create(data: CreateCartaInput) {
    const maxOrdem = _store.reduce((m, c) => Math.max(m, c.ordem), 0)
    const nova: CartaContemplada = {
      ...data,
      id: String(Date.now()),
      ordem: maxOrdem + 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    _store.push(nova)
    return nova
  }

  async update(id: string, data: UpdateCartaInput) {
    _store = _store.map((c) =>
      c.id === id ? { ...c, ...data, updatedAt: new Date() } : c
    )
    return _store.find((c) => c.id === id)!
  }

  async delete(id: string) {
    _store = _store.filter((c) => c.id !== id)
  }

  async reorder(id: string, novaOrdem: number) {
    _store = _store.map((c) =>
      c.id === id ? { ...c, ordem: novaOrdem, updatedAt: new Date() } : c
    )
  }
}

// ── Instância exportada ──────────────────────────────────────────────────────
// Usa Prisma (Postgres) quando DATABASE_URL está configurado; caso contrário,
// cai para o repositório em memória (apenas para desenvolvimento local sem banco).
// OBS: o MockContempladaRepository NÃO persiste entre reinícios do servidor —
// esse era o motivo de "contempladas cadastradas não permanecem salvas".
export const contempladasRepo: IContempladaRepository = process.env.DATABASE_URL
  ? new PrismaContempladaRepository()
  : new MockContempladaRepository()
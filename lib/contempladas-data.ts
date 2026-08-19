// lib/contempladas-data.ts

import { CartaContemplada } from "@/prisma/generated/prisma"

export type Segmento = "imovel" | "veiculo" | "investimento"
export type StatusCota = "disponivel" | "reservada" | "vendida"


export const formatCurrency = (value: number | string | null | undefined): string => {
  if (value == null) return "Consultar"
  if (typeof value === "string") {
    // Tenta converter para número; se não for numérico retorna o texto direto (ex: "Consultar")
    const parsed = parseFloat(value)
    if (isNaN(parsed)) return value
    return parsed.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
  }
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export const statusLabel: Record<StatusCota, string> = {
  disponivel: "Disponível",
  reservada: "Reservada",
  vendida: "Vendida",
}

export const statusColor: Record<StatusCota, string> = {
  disponivel: "bg-emerald-50 text-emerald-700 border-emerald-200",
  reservada: "bg-amber-50 text-amber-700 border-amber-200",
  vendida: "bg-red-50 text-red-500 border-red-200",
}

export const segmentoLabel: Record<Segmento, string> = {
  imovel: "Imóvel",
  veiculo: "Veículo",
  investimento: "Investimento",
}

// Dados de exemplo — substituídos pelo banco futuramente
export const cartasContempladas: CartaContemplada[] = [
  {
    id: "1", ordem: 1, createdAt: new Date("2024-01-10"), updatedAt: new Date("2024-01-10"),
    codCota: "0042", categoria: "Imóvel", segmento: "imovel",
    credito: 350000, entrada: 50000, numParcelas: 180, valorParcela: 2200,
    saldoDevedor: 290000, fundoComum: null, refGarantia: "Imóvel",
    administradora: "Embracon", status: "disponivel", destaque: true,
  },
  {
    id: "2", ordem: 2, createdAt: new Date("2024-01-15"), updatedAt: new Date("2024-01-10"),
    codCota: "0087", categoria: "Veículo", segmento: "veiculo",
    credito: 80000, entrada: 10000, numParcelas: 60, valorParcela: 1450,
    saldoDevedor: 65000, fundoComum: null, refGarantia: null,
    administradora: "Porto Seguro", status: "disponivel", destaque: false,
  },
  {
    id: "3", ordem: 3, createdAt: new Date("2024-02-01"), updatedAt: new Date("2024-01-10"),
    codCota: "0113", categoria: "Investimento", segmento: "investimento",
    credito: 500000, entrada: null, numParcelas: 120, valorParcela: 4800,
    saldoDevedor: 480000, fundoComum: 12000, refGarantia: null,
    administradora: "Magalu", status: "reservada", destaque: false,
  },
]
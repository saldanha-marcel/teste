"use client"

import type React from "react"
import { useState, useMemo, useCallback, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  formatCurrency,
  statusLabel,
  statusColor,
  type Segmento,
  type StatusCota,
} from "@/lib/contempladas-data"
import {
  Home,
  Car,
  LayoutGrid,
  Filter,
  Star,
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Phone,
  SlidersHorizontal,
  X,
} from "lucide-react"
import { siteContent } from "@/content/site-content"
import { CartaContemplada } from "@/prisma/generated/prisma"
import { cn } from "@/lib/utils"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

// ─── Exibição de valor monetário com R$ menor ────────────────────────────────
function CurrencyDisplay({
  value,
  className = "",
  numberClassName = "",
}: {
  value: string | number | null | undefined
  className?: string
  numberClassName?: string
}) {
  if (value == null)
    return <span className="text-gray-300 text-sm">Consultar</span>

  const formatted = formatCurrency(value)

  // Se não é valor numérico (ex: "Consultar"), exibe direto
  if (!formatted.startsWith("R$")) {
    return (
      <span className="text-xs italic text-gray-400">
        {formatted.toLowerCase()}
      </span>
    )
  }

  const raw = formatted.slice(2).trim()

  return (
    <span className={`inline-block leading-none ${className}`}>
      <span className="text-[10px] font-medium align-super mr-px opacity-60">
        R$
      </span>
      <span
        className={`font-bold tabular-nums tracking-tight ${numberClassName}`}
      >
        {raw}
      </span>
    </span>
  )
}

type OrdemCampo = "credito" | "parcela" | "entrada" | "numero_parcela"
type OrdemDirecao = "asc" | "desc"

interface Filtros {
  segmento: Segmento | "todos"
  status: StatusCota | "todas"
  creditoMin: string
  creditoMax: string
  parcelaMin: string
  parcelaMax: string
  ordemCampo: OrdemCampo
  ordemDirecao: OrdemDirecao
  apenasDestaques: boolean
}

const filtrosIniciais: Filtros = {
  segmento: "todos",
  status: "todas",
  creditoMin: "",
  creditoMax: "",
  parcelaMin: "",
  parcelaMax: "",
  ordemCampo: "credito",
  ordemDirecao: "asc",
  apenasDestaques: false,
}

// ─── Linha da tabela ────────────────────────────────────────────────────────
function CartaRow({
  carta,
  destaque,
  selecionada,
}: {
  carta: CartaContemplada
  destaque?: boolean
  selecionada?: boolean
}) {
  const whatsappMsg = encodeURIComponent(
    `Olá! Tenho interesse na carta contemplada Cód. ${carta.codCota} — ${carta.categoria} — Crédito ${formatCurrency(carta.credito)}. Poderia me passar mais informações?`,
  )
  const whatsappLink = `https://wa.me/${siteContent.company.phone2}?text=${whatsappMsg}`

  return (
    <>
      <tr
        id={`carta-desktop-${carta.id}`}
        className={cn(
          "relative border-b border-gray-100 transition-colors hover:bg-gray-50/70",
          {
            "bg-blue-50/30": destaque,
            "ring-2 ring-inset ring-[#194189] bg-blue-50/50": selecionada,
          },
        )}
      >
        {/* Carta / Categoria */}
        <td className="px-4 py-3">
          <div className="flex items-center justify-center gap-3">
            {destaque && (
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#194189] rounded-r" />
            )}
            <div
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
                {
                  "bg-blue-100 text-[#194189]": carta.segmento === "imovel",
                  "bg-indigo-100 text-indigo-700": carta.segmento !== "imovel",
                },
              )}
            >
              {carta.segmento === "imovel" ? (
                <Home className="w-4 h-4" />
              ) : (
                <Car className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-800 text-sm">
                  {carta.categoria}
                </span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Cód. {carta.codCota}
              </p>
            </div>
          </div>
        </td>

        {/* Crédito */}
        <td className="px-4 py-3 text-center">
          <div>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
              Crédito
            </p>
            <CurrencyDisplay
              value={carta.credito}
              className="text-[#194189]"
              numberClassName="text-[17px] tracking-[-0.3px]"
            />
          </div>
        </td>

        {/* Entrada */}
        <td className="px-4 py-3 text-center">
          <div>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
              Entrada
            </p>
            <CurrencyDisplay
              value={carta.entrada || null}
              className="text-gray-800"
              numberClassName="text-sm"
            />
          </div>
        </td>

        {/* Parcelas */}
        <td className="px-4 py-3 text-center" colSpan={2}>
          <div>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
              Parcelas
            </p>
            <span className="text-[13px] font-bold tabular-nums text-gray-700">
              {carta.numParcelas}
              <span className="text-[10px] font-medium opacity-60 mx-0.5">
                x
              </span>
              <CurrencyDisplay
                value={carta.valorParcela}
                className="text-gray-800"
                numberClassName="text-[13px]"
              />
            </span>
          </div>
        </td>

        {/* Administradora */}
        <td className="px-4 py-3 text-center">
          <span className="text-xs text-gray-500">{carta.administradora}</span>
        </td>

        {/* Status */}
        <td className="px-4 py-3 text-center">
          <span
            className={cn(
              "text-[11px] font-semibold px-2.5 py-1 rounded-full border",
              statusColor[carta.status],
            )}
          >
            {statusLabel[carta.status]}
          </span>
        </td>

        {/* Ações */}
        <td className="px-4 py-3">
          <div className="flex items-center justify-center gap-2">
            {carta.status === "disponivel" ? (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#194189] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#0f2d6b] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon size={14} color="currentColor" />
                <span>Interesse</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-400 text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap cursor-not-allowed">
                Reservada
              </span>
            )}
          </div>
        </td>
      </tr>

      {/* Linha expandida com detalhes extras */}
    </>
  )
}

// ─── Card mobile ────────────────────────────────────────────────────────────
function CartaCard({
  carta,
  destaque,
  selecionada,
}: {
  carta: CartaContemplada
  destaque?: boolean
  selecionada?: boolean
}) {
  const whatsappMsg = encodeURIComponent(
    `Olá! Tenho interesse na carta contemplada Cód. ${carta.codCota} — ${carta.categoria} — Crédito ${formatCurrency(carta.credito)}. Poderia me passar mais informações?`,
  )
  const whatsappLink = `https://wa.me/${siteContent.company.phone2}?text=${whatsappMsg}`

  return (
    <div
      id={`carta-mobile-${carta.id}`}
      className={cn("relative border-b border-gray-100 px-4 py-4", {
        "bg-blue-50/30": destaque,
        "ring-2 ring-inset ring-[#194189] bg-blue-50/50": selecionada,
      })}
    >
      {destaque && (
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#194189] rounded-r" />
      )}

      {/* Header do card */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
              {
                "bg-blue-100 text-[#194189]": carta.segmento === "imovel",
                "bg-indigo-100 text-indigo-700": carta.segmento !== "imovel",
              },
            )}
          >
            {carta.segmento === "imovel" ? (
              <Home className="w-3.5 h-3.5" />
            ) : (
              <Car className="w-3.5 h-3.5" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-gray-800 text-sm">
                {carta.categoria}
              </span>
              {destaque && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#194189] bg-blue-100 px-1.5 py-0.5 rounded-full">
                  <Star className="w-2.5 h-2.5 fill-[#194189]" />
                  Destaque
                </span>
              )}
            </div>
            <p className="text-[11px] text-gray-400">
              Cód. {carta.codCota} · {carta.administradora}
            </p>
          </div>
        </div>
        <span
          className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
            statusColor[carta.status],
          )}
        >
          {statusLabel[carta.status]}
        </span>
      </div>

      {/* Grid de valores */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="bg-white rounded-xl border border-gray-100 px-2 py-2.5 text-center flex flex-col items-center">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Crédito
          </p>
          <CurrencyDisplay
            value={carta.credito}
            className="text-[#194189]"
            numberClassName="text-[14px] tracking-[-0.3px]"
          />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 px-2 py-2.5 text-center flex flex-col items-center">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Entrada
          </p>
          <CurrencyDisplay
            value={carta.entrada || null}
            className="text-gray-800"
            numberClassName="text-[13px]"
          />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 px-2 py-2.5 text-center flex flex-col items-center">
          <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Parcelas
          </p>
          <span className="flex flex-col items-center gap-0.5 text-gray-700">
            <span className="text-[11px] font-semibold tabular-nums opacity-70">
              {carta.numParcelas}x
            </span>
            <CurrencyDisplay
              value={carta.valorParcela}
              className="text-gray-800"
              numberClassName="text-[13px]"
            />
          </span>
        </div>
      </div>

      {/* Ação */}
      {carta.status === "disponivel" ? (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[#194189] text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-[#0f2d6b] transition-colors"
        >
          <WhatsAppIcon size={14} color="currentColor" />
          Tenho interesse
        </a>
      ) : (
        <div className="flex items-center justify-center gap-2 w-full bg-gray-100 text-gray-400 text-xs font-semibold py-2.5 rounded-xl cursor-not-allowed">
          Reservada
        </div>
      )}
    </div>
  )
}

// ─── Cabeçalho ordenável ─────────────────────────────────────────────────────
function ThSortable({
  campo,
  label,
  ordemCampo,
  ordemDirecao,
  onSort,
  className = "",
  colSpan,
  align = "right",
}: {
  campo: OrdemCampo
  label: string
  ordemCampo: OrdemCampo
  ordemDirecao: OrdemDirecao
  onSort: (c: OrdemCampo) => void
  className?: string
  colSpan?: number
  align?: "right" | "center"
}) {
  const ativo = ordemCampo === campo
  const alignTextClass = align === "center" ? "text-center" : "text-right"
  const alignJustifyClass =
    align === "center" ? "justify-center" : "justify-end"
  return (
    <th
      colSpan={colSpan}
      className={`px-4 py-3 ${alignTextClass} text-[11px] font-semibold text-gray-500 uppercase tracking-wide cursor-pointer select-none hover:text-[#194189] transition-colors ${className}`}
      onClick={() => onSort(campo)}
    >
      <span className={`inline-flex items-center ${alignJustifyClass} gap-1`}>
        {label}
        {ativo ? (
          ordemDirecao === "asc" ? (
            <ArrowUp className="w-3 h-3 text-[#194189]" />
          ) : (
            <ArrowDown className="w-3 h-3 text-[#194189]" />
          )
        ) : (
          <ArrowUpDown className="w-3 h-3 opacity-30" />
        )}
      </span>
    </th>
  )
}

// ─── Input de filtro monetário com máscara automática (milhar + centavos) ───
function MoneyFilterInput({
  value,
  onChange,
  placeholder = "0,00",
}: {
  value: string
  onChange: (raw: string) => void
  placeholder?: string
}) {
  // `value` é armazenado como string decimal (ex: "150000.50")
  const displayValue = value
    ? Number(value).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : ""

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "")
    if (digits === "") {
      onChange("")
      return
    }
    const asFloat = Number(digits) / 100
    onChange(String(asFloat))
  }

  return (
    <div className="relative w-full">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-gray-400 pointer-events-none">
        R$
      </span>
      <input
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        value={displayValue}
        onChange={handleChange}
        className="w-full border border-gray-200 rounded-lg pl-7 pr-3 py-2 text-xs focus:outline-none focus:border-[#194189] transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
    </div>
  )
}

// ─── Painel de filtros ───────────────────────────────────────────────────────
function FiltroPanel({
  filtros,
  onChange,
  onReset,
  totalResultados,
}: {
  filtros: Filtros
  onChange: (f: Partial<Filtros>) => void
  onReset: () => void
  totalResultados: number
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#194189]" />
          <h3 className="font-semibold text-gray-800 text-sm">Filtros</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <X className="w-3 h-3" /> Limpar
        </button>
      </div>

      {/* Segmento */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
          Segmento
        </label>
        <div className="flex gap-2">
          {(["todos", "imovel", "veiculo"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onChange({ segmento: s })}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-all ${
                filtros.segmento === s
                  ? "bg-[#194189] text-white border-[#194189]"
                  : "bg-white text-gray-500 border-gray-200 hover:border-[#194189]"
              }`}
            >
              {s === "todos" ? "Todos" : s === "imovel" ? "Imóvel" : "Veículo"}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
          Situação
        </label>
        <div className="flex flex-col gap-1.5">
          {(["todas", "disponivel", "reservada"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onChange({ status: s })}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all text-left ${
                filtros.status === s
                  ? "bg-[#194189]/5 border-[#194189]/30 text-[#194189]"
                  : "border-transparent text-gray-500 hover:bg-gray-50"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  s === "disponivel"
                    ? "bg-emerald-500"
                    : s === "reservada"
                      ? "bg-amber-500"
                      : "bg-gray-300"
                }`}
              />
              {s === "todas" ? "Todas" : statusLabel[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Crédito */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
          Valor do crédito
        </label>
        <div className="flex gap-2">
          <MoneyFilterInput
            value={filtros.creditoMin}
            onChange={(raw) => onChange({ creditoMin: raw })}
          />
          <MoneyFilterInput
            value={filtros.creditoMax}
            onChange={(raw) => onChange({ creditoMax: raw })}
          />
        </div>
      </div>

      {/* Parcela */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
          Valor da parcela
        </label>
        <div className="flex gap-2">
          <MoneyFilterInput
            value={filtros.parcelaMin}
            onChange={(raw) => onChange({ parcelaMin: raw })}
          />
          <MoneyFilterInput
            value={filtros.parcelaMax}
            onChange={(raw) => onChange({ parcelaMax: raw })}
          />
        </div>
      </div>

      {/* Destaques toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <div
          onClick={() =>
            onChange({ apenasDestaques: !filtros.apenasDestaques })
          }
          className={`w-9 h-5 rounded-full transition-all flex items-center px-0.5 ${
            filtros.apenasDestaques ? "bg-[#194189]" : "bg-gray-200"
          }`}
        >
          <div
            className={`w-4 h-4 bg-white rounded-full shadow transition-all ${
              filtros.apenasDestaques ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </div>
        <span className="text-xs text-gray-600 font-medium flex items-center gap-1">
          <Star className="w-3 h-3 text-[#194189]" />
          Apenas destaques
        </span>
      </label>

      <div className="mt-5 pt-4 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">
          <span className="font-bold text-[#194189] text-sm">
            {totalResultados}
          </span>{" "}
          carta{totalResultados !== 1 ? "s" : ""} encontrada
          {totalResultados !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  )
}

// ─── Página principal ────────────────────────────────────────────────────────
export default function ContempladosClientPage() {
  const searchParams = useSearchParams()
  const cartaDestacadaId = searchParams.get("carta")

  const [cartas, setCartas] = useState<CartaContemplada[]>([])
  const [loading, setLoading] = useState(true)
  const [filtros, setFiltros] = useState<Filtros>(filtrosIniciais)
  const [filtrosMobileAberto, setFiltrosMobileAberto] = useState(false)

  const atualizarFiltros = useCallback((novos: Partial<Filtros>) => {
    setFiltros((prev) => ({ ...prev, ...novos }))
  }, [])

  const resetarFiltros = useCallback(() => {
    setFiltros(filtrosIniciais)
  }, [])

  const handleSort = useCallback((campo: OrdemCampo) => {
    setFiltros((prev) => ({
      ...prev,
      ordemCampo: campo,
      ordemDirecao:
        prev.ordemCampo === campo
          ? prev.ordemDirecao === "asc"
            ? "desc"
            : "asc"
          : "asc",
    }))
  }, [])

  useEffect(() => {
    async function fetchCartas() {
      try {
        const res = await fetch("/api/contempladas")
        const data = await res.json()
        const normalizado = data.map((c: any) => ({
          ...c,
          valorParcela: c.valorParcela ?? c.valor_parcela ?? 0,
          entrada: c.entrada ?? null,
          destaque: c.destaque ?? false,
        }))
        setCartas(normalizado)
      } catch (err) {
        console.error("Erro ao buscar cartas:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchCartas()
  }, [])

  // Rola até a carta indicada por ?carta=<id> (ex: vindo da recomendação do simulador).
  // Desktop e mobile renderizam elementos separados (só um fica visível por vez
  // via CSS), então escolhe o que estiver de fato visível na viewport atual.
  useEffect(() => {
    if (!cartaDestacadaId || cartas.length === 0) return
    const timer = setTimeout(() => {
      const desktop = document.getElementById(`carta-desktop-${cartaDestacadaId}`)
      const mobile = document.getElementById(`carta-mobile-${cartaDestacadaId}`)
      const alvo = [desktop, mobile].find((el) => el && el.offsetParent !== null)
      alvo?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 300)
    return () => clearTimeout(timer)
  }, [cartaDestacadaId, cartas])

  const cartasFiltradas = useMemo(() => {
    let resultado = [...cartas]

    if (filtros.segmento !== "todos")
      resultado = resultado.filter((c) => c.segmento === filtros.segmento)
    if (filtros.status !== "todas")
      resultado = resultado.filter((c) => c.status === filtros.status)
    if (filtros.creditoMin)
      resultado = resultado.filter(
        (c) => c.credito >= Number(filtros.creditoMin),
      )
    if (filtros.creditoMax)
      resultado = resultado.filter(
        (c) => c.credito <= Number(filtros.creditoMax),
      )
    if (filtros.parcelaMin)
      resultado = resultado.filter(
        (c) => c.valorParcela >= Number(filtros.parcelaMin),
      )
    if (filtros.parcelaMax)
      resultado = resultado.filter(
        (c) => c.valorParcela <= Number(filtros.parcelaMax),
      )
    if (filtros.apenasDestaques) resultado = resultado.filter((c) => c.destaque)

    resultado = resultado.toSorted((a, b) => {
      // destaque primeiro
      if (a.destaque !== b.destaque) {
        return a.destaque ? -1 : 1
      }

      let valA = 0
      let valB = 0

      switch (filtros.ordemCampo) {
        case "credito":
          valA = a.credito
          valB = b.credito
          break

        case "parcela":
          valA = a.valorParcela
          valB = b.valorParcela
          break

        case "entrada":
          valA =
            typeof a.entrada === "string" && isNaN(parseFloat(a.entrada))
              ? -Infinity
              : parseFloat(a.entrada ?? "0") || 0
          valB =
            typeof b.entrada === "string" && isNaN(parseFloat(b.entrada))
              ? -Infinity
              : parseFloat(b.entrada ?? "0") || 0
          break

        case "numero_parcela":
          valA = a.numParcelas
          valB = b.numParcelas
          break
      }

      return filtros.ordemDirecao === "asc" ? valA - valB : valB - valA
    })

    return resultado
  }, [cartas, filtros])

  const destaques = cartasFiltradas.filter((c) => c.destaque)
  const normais = cartasFiltradas.filter((c) => !c.destaque)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 animate-pulse">Carregando cartas...</p>
      </div>
    )
  }

  const thSortProps = {
    ordemCampo: filtros.ordemCampo,
    ordemDirecao: filtros.ordemDirecao,
    onSort: handleSort,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="relative bg-[#194189] text-white pt-28 pb-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-blue-200 text-sm mb-3">
              <span>Consórcio</span>
              <span>›</span>
              <span className="text-white font-medium">
                Cartas Contempladas
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Cartas Contempladas
            </h1>
            <p className="text-blue-100 text-base max-w-xl">
              Adquira crédito imediato com condições especiais. Imóveis e
              veículos com entrada e parcelas que cabem no seu planejamento.
            </p>
            {/* Quick filters */}
            <div className="flex flex-wrap gap-3 mt-6">
              {(["todos", "imovel", "veiculo"] as const).map((s) => {
                const Icon =
                  s === "imovel" ? Home : s === "veiculo" ? Car : LayoutGrid
                return (
                  <button
                    key={s}
                    onClick={() => atualizarFiltros({ segmento: s })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      filtros.segmento === s
                        ? "bg-white text-[#194189]"
                        : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {s === "todos"
                      ? "Todos"
                      : s === "imovel"
                        ? "Imóvel"
                        : "Veículo"}
                  </button>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Mobile filter toggle */}
        <button
          onClick={() => setFiltrosMobileAberto(!filtrosMobileAberto)}
          className="lg:hidden w-full flex items-center justify-between bg-white rounded-xl border border-gray-100 px-4 py-3 mb-4 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Filter className="w-4 h-4 text-[#194189]" />
            Filtrar cartas
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">
              {cartasFiltradas.length} resultado
              {cartasFiltradas.length !== 1 ? "s" : ""}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${filtrosMobileAberto ? "rotate-180" : ""}`}
            />
          </div>
        </button>

        <AnimatePresence>
          {filtrosMobileAberto && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden mb-4"
            >
              <FiltroPanel
                filtros={filtros}
                onChange={atualizarFiltros}
                onReset={resetarFiltros}
                totalResultados={cartasFiltradas.length}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-6">
          {/* Sidebar desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FiltroPanel
              filtros={filtros}
              onChange={atualizarFiltros}
              onReset={resetarFiltros}
              totalResultados={cartasFiltradas.length}
            />
          </aside>

          {/* Tabela */}
          <main className="flex-1 min-w-0">
            {cartasFiltradas.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-300" />
                </div>
                <p className="text-gray-500 font-medium mb-2">
                  Nenhuma carta encontrada
                </p>
                <p className="text-sm text-gray-400 mb-4">
                  Tente ajustar os filtros para ver mais resultados
                </p>
                <button
                  onClick={resetarFiltros}
                  className="text-sm text-[#194189] font-semibold hover:underline"
                >
                  Limpar filtros
                </button>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-sm">
                    {/* Cabeçalho */}
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/80">
                        <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                          Carta
                        </th>
                        <ThSortable
                          campo="credito"
                          label="Crédito"
                          align="center"
                          {...thSortProps}
                        />
                        <ThSortable
                          campo="entrada"
                          label="Entrada"
                          align="center"
                          {...thSortProps}
                        />
                        <ThSortable
                          campo="parcela"
                          label="Parcelas"
                          align="center"
                          {...thSortProps}
                          colSpan={2}
                        />
                        <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                          Administradora
                        </th>
                        <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                          Situação
                        </th>
                        <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                          Ação
                        </th>
                      </tr>
                    </thead>

                    {/* Destaques */}
                    {destaques.length > 0 && !filtros.apenasDestaques && (
                      <>
                        <tbody>
                          <tr>
                            <td
                              colSpan={8}
                              className="px-4 py-2 bg-blue-50/50 border-b border-blue-100"
                            >
                              <div className="flex items-center gap-1.5">
                                <Star className="w-3 h-3 text-[#194189] fill-[#194189]" />
                                <span className="text-[11px] font-bold text-[#194189] uppercase tracking-wide">
                                  Destaques
                                </span>
                                <span className="bg-[#194189]/10 text-[#194189] text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                                  {destaques.length}
                                </span>
                              </div>
                            </td>
                          </tr>
                          {destaques.map((carta) => (
                            <CartaRow
                              key={carta.id}
                              carta={carta}
                              destaque
                              selecionada={carta.id === cartaDestacadaId}
                            />
                          ))}
                        </tbody>

                        {normais.length > 0 && (
                          <tbody>
                            <tr>
                              <td
                                colSpan={8}
                                className="px-4 py-2 bg-gray-50 border-b border-gray-100 border-t border-dashed"
                              >
                                <div className="flex items-center gap-1.5">
                                  <LayoutGrid className="w-3 h-3 text-gray-400" />
                                  <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                                    Todas as cartas
                                  </span>
                                  <span className="bg-gray-200 text-gray-600 text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                                    {normais.length}
                                  </span>
                                </div>
                              </td>
                            </tr>
                            {normais.map((carta) => (
                              <CartaRow
                                key={carta.id}
                                carta={carta}
                                selecionada={carta.id === cartaDestacadaId}
                              />
                            ))}
                          </tbody>
                        )}
                      </>
                    )}

                    {/* Sem destaques separados (filtro "apenas destaques" ativo, ou sem nenhum destaque) */}
                    {(filtros.apenasDestaques || destaques.length === 0) && (
                      <tbody>
                        {cartasFiltradas.map((carta) => (
                          <CartaRow
                            key={carta.id}
                            carta={carta}
                            destaque={carta.destaque}
                            selecionada={carta.id === cartaDestacadaId}
                          />
                        ))}
                      </tbody>
                    )}
                  </table>
                </div>

                {/* Cards mobile */}
                <div className="md:hidden divide-y divide-gray-50">
                  {destaques.length > 0 && !filtros.apenasDestaques && (
                    <>
                      <div className="px-4 py-2 bg-blue-50/50 border-b border-blue-100 flex items-center gap-1.5">
                        <Star className="w-3 h-3 text-[#194189] fill-[#194189]" />
                        <span className="text-[11px] font-bold text-[#194189] uppercase tracking-wide">
                          Destaques
                        </span>
                        <span className="bg-[#194189]/10 text-[#194189] text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                          {destaques.length}
                        </span>
                      </div>
                      {destaques.map((carta) => (
                        <CartaCard
                          key={carta.id}
                          carta={carta}
                          destaque
                          selecionada={carta.id === cartaDestacadaId}
                        />
                      ))}
                      {normais.length > 0 && (
                        <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-1.5">
                          <LayoutGrid className="w-3 h-3 text-gray-400" />
                          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                            Todas as cartas
                          </span>
                          <span className="bg-gray-200 text-gray-600 text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                            {normais.length}
                          </span>
                        </div>
                      )}
                      {normais.map((carta) => (
                        <CartaCard
                          key={carta.id}
                          carta={carta}
                          selecionada={carta.id === cartaDestacadaId}
                        />
                      ))}
                    </>
                  )}
                  {(filtros.apenasDestaques || destaques.length === 0) &&
                    cartasFiltradas.map((carta) => (
                      <CartaCard
                        key={carta.id}
                        carta={carta}
                        destaque={carta.destaque}
                        selecionada={carta.id === cartaDestacadaId}
                      />
                    ))}
                </div>

                {/* Footer da tabela */}
                <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
                  <p className="text-xs text-gray-400">
                    Exibindo{" "}
                    <span className="font-semibold text-gray-600">
                      {cartasFiltradas.length}
                    </span>{" "}
                    carta{cartasFiltradas.length !== 1 ? "s" : ""}
                  </p>
                  <p className="text-xs text-gray-400">
                    Clique nas colunas para ordenar
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* CTA de contato */}
        <div className="mt-12 bg-gradient-to-r from-[#194189] to-blue-500 rounded-2xl p-6 md:p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-2">
            Não encontrou o que procurava?
          </h3>
          <p className="text-blue-100 text-sm mb-6">
            Nossa equipe pode te ajudar a encontrar a carta ideal ou montar uma
            solução personalizada.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={siteContent.company.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-[#194189] px-6 py-3 rounded-xl font-semibold text-sm hover:bg-blue-50 transition-colors"
            >
              <WhatsAppIcon size={16} color="currentColor" />
              Falar pelo WhatsApp
            </a>
            <a
              href={`tel:${siteContent.company.phone}`}
              className="flex items-center gap-2 bg-white/10 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {siteContent.company.phone}
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

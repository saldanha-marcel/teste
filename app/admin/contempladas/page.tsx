"use client"

import React, { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  formatCurrency,
  statusLabel,
  statusColor,
  type StatusCota,
  Segmento,
} from "@/lib/contempladas-data"
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  Home,
  Car,
  X,
  Save,
  Eye,
  LayoutGrid,
  CheckCircle2,
  AlertCircle,
  ChartNoAxesCombined,
} from "lucide-react"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { CartaContemplada } from "@/prisma/generated/prisma"

const campoVazio: FormData = {
  codCota: "",
  categoria: "Veículo",
  segmento: "veiculo",
  credito: 0,
  entrada: null,
  numParcelas: 12,
  valorParcela: 0,
  saldoDevedor: 0,
  fundoComum: null,
  refGarantia: null,
  administradora: "",
  status: "disponivel",
  destaque: false,
}

function Toast({ msg, tipo }: { msg: string; tipo: "sucesso" | "erro" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${
        tipo === "sucesso" ? "bg-emerald-600" : "bg-red-500"
      }`}
    >
      {tipo === "sucesso" ? (
        <CheckCircle2 className="w-4 h-4" />
      ) : (
        <AlertCircle className="w-4 h-4" />
      )}
      {msg}
    </motion.div>
  )
}

function formatBRL(value: number | null | undefined) {
  if (value == null || isNaN(value)) return ""

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

function parseBRL(value: string) {
  const numeric = value.replace(/\D/g, "")

  return Number(numeric) / 100
}

function InputField({
  label,
  campo,
  tipo = "text",
  obrigatorio = false,
  placeholder = "",
  form,
  set,
}: {
  label: string
  campo: keyof FormData
  tipo?: string
  obrigatorio?: boolean
  placeholder?: string
  form: FormData
  set: (campo: keyof FormData, valor: unknown) => void
}) {
  const isMoney = tipo === "money"

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        {label} {obrigatorio && <span className="text-red-500">*</span>}
      </label>
      <Input
        type={tipo}
        value={
          isMoney
            ? formatBRL(form[campo] as number)
            : ((form[campo] as string | number) ?? "")
        }
        onChange={(e) => {
          if (isMoney) {
            set(campo, parseBRL(e.target.value))
            return
          }

          set(
            campo,
            tipo === "number"
              ? e.target.value === ""
                ? null
                : Number(e.target.value)
              : e.target.value,
          )
        }}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#194189] transition-colors"
      />
    </div>
  )
}

// Campo especial de Entrada: valor monetário ou "Consultar" via toggle
function InputEntrada({
  form,
  set,
}: {
  form: FormData
  set: (campo: keyof FormData, valor: unknown) => void
}) {
  const raw = form.entrada as number | null
  const [isConsultar, setIsConsultar] = useState(false)

  const displayValue =
    raw == null
      ? ""
      : new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(raw)

  function handleToggle() {
    const next = !isConsultar
    setIsConsultar(next)
    if (next) set("entrada", null)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const numeric = e.target.value.replace(/\D/g, "")
    set("entrada", numeric === "" ? null : Number(numeric) / 100)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-xs font-semibold text-gray-500">
          Entrada (R$)
        </label>
        <label
          onClick={handleToggle}
          className="flex items-center gap-1.5 cursor-pointer select-none"
        >
          <div
            className={`w-7 h-4 rounded-full transition-all flex items-center px-0.5 ${
              isConsultar ? "bg-amber-500" : "bg-gray-200"
            }`}
          >
            <div
              className={`w-3 h-3 bg-white rounded-full shadow transition-all ${
                isConsultar ? "translate-x-3" : "translate-x-0"
              }`}
            />
          </div>
          <span className="text-[11px] font-semibold text-gray-500">
            A consultar
          </span>
        </label>
      </div>
      <Input
        type="text"
        value={isConsultar ? "" : displayValue}
        onChange={handleChange}
        disabled={isConsultar}
        placeholder={isConsultar ? "Consultar" : "R$ 0,00"}
        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors ${
          isConsultar
            ? "cursor-not-allowed"
            : "border-gray-200 focus:border-[#194189]"
        }`}
      />
    </div>
  )
}

type FormData = Omit<
  CartaContemplada,
  "id" | "createdAt" | "updatedAt" | "ordem"
>

function ModalCarta({
  carta,
  onSave,
  onClose,
}: {
  carta: FormData | null
  onSave: (data: FormData) => void
  onClose: () => void
}) {
  const [form, setForm] = useState<FormData>(carta ?? campoVazio)

  const set = (campo: keyof FormData, valor: unknown) => {
    setForm((prev) => ({ ...prev, [campo]: valor }))
  }

  const handleSubmit = () => {
    if (!form.codCota || !form.administradora || !form.credito) {
      alert(
        "Preencha os campos obrigatórios: Cód. Cota, Crédito e Administradora.",
      )
      return
    }
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="font-bold text-gray-800">
            {carta ? "Editar carta" : "Nova carta contemplada"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="Cód. Cota"
            campo="codCota"
            obrigatorio
            placeholder="Ex: 0042"
            form={form}
            set={set}
          />

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">
              Categoria <span className="text-red-500">*</span>
            </label>
            <select
              value={form.segmento}
              onChange={(e) => {
                const seg = e.target.value as Segmento
                const labels: Record<Segmento, string> = {
                  imovel: "Imóvel",
                  veiculo: "Veículo",
                }
                set("segmento", seg)
                set("categoria", labels[seg])
              }}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#194189] transition-colors"
            >
              <option value="veiculo">Veículo</option>
              <option value="imovel">Imóvel</option>
            </select>
          </div>

          <InputField
            label="Crédito (R$)"
            campo="credito"
            tipo="money"
            obrigatorio
            placeholder="R$ 0,00"
            form={form}
            set={set}
          />
          <InputEntrada form={form} set={set} />
          <InputField
            label="Nº de Parcelas"
            campo="numParcelas"
            tipo="number"
            placeholder="12"
            form={form}
            set={set}
          />
          <InputField
            label="Valor Parcela (R$)"
            campo="valorParcela"
            tipo="money"
            placeholder="R$ 0,00"
            form={form}
            set={set}
          />
          <InputField
            label="Saldo Devedor (R$)"
            campo="saldoDevedor"
            tipo="money"
            placeholder="R$ 0,00"
            form={form}
            set={set}
          />
          <InputField
            label="Fundo Comum (R$)"
            campo="fundoComum"
            tipo="money"
            placeholder="Opcional"
            form={form}
            set={set}
          />
          <InputField
            label="Ref. Garantia"
            campo="refGarantia"
            placeholder="Ex: Imóvel"
            form={form}
            set={set}
          />
          <InputField
            label="Administradora"
            campo="administradora"
            obrigatorio
            placeholder="Ex: Embracon"
            form={form}
            set={set}
          />

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => set("status", e.target.value as StatusCota)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#194189] transition-colors"
            >
              <option value="disponivel">Disponível</option>
              <option value="reservada">Reservada</option>
              <option value="vendida">Vendida</option>
            </select>
          </div>

          <div className="flex items-center gap-3 sm:col-span-2">
            <label
              onClick={() => set("destaque", !form.destaque)}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div
                className={`w-9 h-5 rounded-full transition-all flex items-center px-0.5 ${
                  form.destaque ? "bg-[#194189]" : "bg-gray-200"
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full shadow transition-all ${
                    form.destaque ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <Star className="w-4 h-4 text-[#194189]" />
                Marcar como destaque
              </span>
            </label>
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#194189] text-white text-sm font-semibold hover:bg-[#0f2d6b] transition-colors"
          >
            <Save className="w-4 h-4" />
            Salvar carta
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function AdminContempladosPage() {
  const [cartas, setCartas] = useState<CartaContemplada[]>([])
  const [loading, setLoading] = useState(true)

  const [modalAberto, setModalAberto] = useState(false)
  const [cartaEditando, setCartaEditando] = useState<CartaContemplada | null>(
    null,
  )
  const [toast, setToast] = useState<{
    msg: string
    tipo: "sucesso" | "erro"
  } | null>(null)

  const showToast = (msg: string, tipo: "sucesso" | "erro" = "sucesso") => {
    setToast({ msg, tipo })
    setTimeout(() => setToast(null), 3000)
  }

  const abrirNova = () => {
    setCartaEditando(null)
    setModalAberto(true)
  }

  const abrirEditar = (carta: CartaContemplada) => {
    setCartaEditando(carta)
    setModalAberto(true)
  }

  const loadCartas = async () => {
    const res = await fetch("/api/contempladas")
    const data = await res.json()
    setCartas(data)
  }

  const salvar = useCallback(
    async (data: FormData) => {
      try {
        const res = cartaEditando
          ? await fetch(`/api/contempladas/${cartaEditando.id}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            })
          : await fetch("/api/contempladas", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            })

        if (!res.ok) {
          const errBody = await res.json().catch(() => null)
          throw new Error(errBody?.error ?? `Erro ${res.status} ao salvar`)
        }

        showToast(
          cartaEditando ? "Atualizada com sucesso!" : "Criada com sucesso!",
        )
        await loadCartas()
        setModalAberto(false)
      } catch (err) {
        console.error(err)
        showToast(err instanceof Error ? err.message : "Erro ao salvar", "erro")
      }
    },
    [cartaEditando],
  )

  const excluir = async (id: string) => {
    if (!confirm("Tem certeza?")) return

    await fetch(`/api/contempladas/${id}`, {
      method: "DELETE",
    })

    await loadCartas()
    showToast("Removida")
  }

  const toggleDestaque = async (carta: CartaContemplada) => {
    await fetch(`/api/contempladas/${carta.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        destaque: !carta.destaque,
      }),
    })

    await loadCartas()
  }

  const moverOrdem = async (carta: CartaContemplada, novaOrdem: number) => {
    await fetch(`/api/contempladas/${carta.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ordem: novaOrdem,
      }),
    })

    await loadCartas()
  }

  const sortedCartas = [...cartas].sort((a, b) => {
    if (a.destaque && !b.destaque) return -1
    if (!a.destaque && b.destaque) return 1
    return a.ordem - b.ordem
  })

  const stats = {
    total: cartas.length,
    disponiveis: cartas.filter((c) => c.status === "disponivel").length,
    reservadas: cartas.filter((c) => c.status === "reservada").length,
    destaques: cartas.filter((c) => c.destaque).length,
    imoveis: cartas.filter((c) => c.segmento === "imovel").length,
    veiculos: cartas.filter((c) => c.segmento === "veiculo").length,
  }

  useEffect(() => {
    async function fetchCartas() {
      try {
        const res = await fetch("/api/contempladas")
        const data = await res.json()
        setCartas(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchCartas()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header admin */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-[#194189] rounded-lg flex items-center justify-center">
              <LayoutGrid className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Painel Admin</p>
              <p className="font-bold text-gray-800 text-sm leading-tight">
                Cartas Contempladas
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/contempladas"
              target="_blank"
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#194189] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              Ver página pública
            </Link>
            <button
              onClick={abrirNova}
              className="flex items-center gap-2 bg-[#194189] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#0f2d6b] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nova carta
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {[
            {
              label: "Total",
              value: stats.total,
              color: "bg-gray-800 text-white",
            },
            {
              label: "Disponíveis",
              value: stats.disponiveis,
              color: "bg-emerald-600 text-white",
            },
            {
              label: "Reservadas",
              value: stats.reservadas,
              color: "bg-amber-500 text-white",
            },
            {
              label: "Destaques",
              value: stats.destaques,
              color: "bg-[#194189] text-white",
            },
            {
              label: "Imóveis",
              value: stats.imoveis,
              color: "bg-blue-700 text-white",
            },
            {
              label: "Veículos",
              value: stats.veiculos,
              color: "bg-indigo-600 text-white",
            },
          ].map((s) => (
            <div
              key={s.label}
              className={`${s.color} rounded-xl p-3 text-center`}
            >
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs opacity-80 font-medium mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabela */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800">Gerenciar cartas</h2>
            <p className="text-xs text-gray-400">
              Arraste ou use as setas para reordenar
            </p>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Ordem
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Cód.
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Categoria
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Crédito
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Entrada
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Nº Parcelas
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Parcela
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Administradora
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Destaque
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {sortedCartas.map((carta, idx) => (
                    <motion.tr
                      key={carta.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${
                        carta.destaque ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => moverOrdem(carta, carta.ordem - 1)}
                            disabled={idx === 0}
                            className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 transition-colors"
                          >
                            <ArrowUp className="w-3 h-3 text-gray-400" />
                          </button>
                          <span className="text-xs text-gray-400 w-5 text-center">
                            {idx + 1}
                          </span>
                          <button
                            onClick={() => moverOrdem(carta, carta.ordem + 1)}
                            disabled={idx === sortedCartas.length - 1}
                            className="p-1 hover:bg-gray-100 rounded disabled:opacity-30 transition-colors"
                          >
                            <ArrowDown className="w-3 h-3 text-gray-400" />
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">
                        {carta.codCota}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          {carta.segmento === "imovel" ? (
                            <Home className="w-3.5 h-3.5 text-[#194189]" />
                          ) : carta.segmento === "veiculo" ? (
                            <Car className="w-3.5 h-3.5 text-indigo-600" />
                          ) : (
                            <ChartNoAxesCombined className="w-3.5 h-3.5 text-emerald-600" />
                          )}
                          <span className="text-gray-700 text-xs">
                            {carta.categoria}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#194189] text-xs">
                        {formatCurrency(carta.credito)}
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">
                        {formatCurrency(carta.entrada)}
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">
                        {carta.numParcelas}x
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">
                        {formatCurrency(carta.valorParcela)}
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-xs">
                        {carta.administradora}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[carta.status]}`}
                        >
                          {statusLabel[carta.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleDestaque(carta)}
                          className={`p-1.5 rounded-lg transition-all ${
                            carta.destaque
                              ? "bg-[#194189]/10 text-[#194189]"
                              : "text-gray-300 hover:text-gray-400 hover:bg-gray-100"
                          }`}
                        >
                          <Star
                            className={`w-4 h-4 ${carta.destaque ? "fill-[#194189]" : ""}`}
                          />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => abrirEditar(carta)}
                            className="p-1.5 hover:bg-blue-50 text-gray-400 hover:text-[#194189] rounded-lg transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => excluir(carta.id)}
                            className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-gray-50">
            {sortedCartas.map((carta, idx) => (
              <div
                key={carta.id}
                className={`p-4 ${carta.destaque ? "bg-blue-50/30" : ""}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        carta.segmento === "imovel"
                          ? "bg-blue-50"
                          : "bg-indigo-50"
                      }`}
                    >
                      {carta.segmento === "imovel" ? (
                        <Home className="w-3.5 h-3.5 text-[#194189]" />
                      ) : carta.segmento === "veiculo" ? (
                        <Car className="w-3.5 h-3.5 text-indigo-600" />
                      ) : (
                        <ChartNoAxesCombined className="w-3.5 h-3.5 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">
                        {carta.categoria}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        Cód. {carta.codCota}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusColor[carta.status]}`}
                  >
                    {statusLabel[carta.status]}
                  </span>
                </div>
                <p className="text-lg font-bold text-[#194189] mb-2">
                  {formatCurrency(carta.credito)}
                </p>
                <p className="text-xs text-gray-500 mb-3">
                  {carta.administradora} · {carta.numParcelas}x{" "}
                  {formatCurrency(carta.valorParcela)}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moverOrdem(carta, carta.ordem - 1)}
                      disabled={idx === 0}
                      className="p-1.5 hover:bg-gray-100 rounded-lg disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                    <button
                      onClick={() => moverOrdem(carta, carta.ordem + 1)}
                      disabled={idx === sortedCartas.length - 1}
                      className="p-1.5 hover:bg-gray-100 rounded-lg disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleDestaque(carta)}
                      className={`p-1.5 rounded-lg ${carta.destaque ? "bg-[#194189]/10 text-[#194189]" : "text-gray-300"}`}
                    >
                      <Star
                        className={`w-4 h-4 ${carta.destaque ? "fill-[#194189]" : ""}`}
                      />
                    </button>
                    <button
                      onClick={() => abrirEditar(carta)}
                      className="p-1.5 hover:bg-blue-50 text-gray-400 hover:text-[#194189] rounded-lg"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => excluir(carta.id)}
                      className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cartas.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-gray-400 text-sm">
                Nenhuma carta cadastrada ainda.
              </p>
              <button
                onClick={abrirNova}
                className="mt-3 text-sm text-[#194189] font-semibold hover:underline"
              >
                Adicionar a primeira carta
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalAberto && (
          <ModalCarta
            carta={cartaEditando}
            onSave={salvar}
            onClose={() => setModalAberto(false)}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast msg={toast.msg} tipo={toast.tipo} />}
      </AnimatePresence>
    </div>
  )
}

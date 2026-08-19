"use client"

import type React from "react"
import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Building2,
  Car,
  CheckCircle2,
  Loader2,
  Calculator,
  User,
  DollarSign,
  ChartNoAxesCombined,
} from "lucide-react"
import Link from "next/link"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./ui/carousel"
import { CurrencyInput } from "./currency-input"
import {
  formatCurrency,
  statusLabel,
  statusColor,
} from "@/lib/contempladas-data"
import { siteContent } from "@/content/site-content"
import type { CartaContemplada } from "@/prisma/generated/prisma"

// Margem de tolerância para considerar uma carta compatível com o crédito simulado
const CREDIT_MATCH_TOLERANCE = 0.15

// ─── Domínios válidos de e-mail ──────────────────────────────────────────────
const VALID_TLDS = new Set([
  "com",
  "net",
  "org",
  "edu",
  "gov",
  "mil",
  "int",
  "br",
  "us",
  "uk",
  "ca",
  "au",
  "de",
  "fr",
  "it",
  "es",
  "pt",
  "io",
  "co",
  "info",
  "biz",
  "me",
  "tv",
  "app",
  "dev",
  "ai",
  "com.br",
  "org.br",
  "edu.br",
  "gov.br",
  "net.br",
  "adv.br",
])

// Typos comuns que NÃO devem ser aceitos
const TYPO_DOMAINS = new Set([
  "gmil.com",
  "gmal.com",
  "gmaill.com",
  "gnail.com",
  "gail.com",
  "hotmal.com",
  "hotmil.com",
  "hotmai.com",
  "homail.com",
  "hotmale.com",
  "yahooo.com",
  "yaho.com",
  "yaoo.com",
  "outlok.com",
  "outloo.com",
  "outloook.com",
])

function validateEmail(email: string): string {
  if (!email) return "E-mail é obrigatório"

  // Formato básico
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "E-mail inválido"

  const [, domain] = email.toLowerCase().split("@")
  if (!domain) return "E-mail inválido"

  // Domínio com typo conhecido
  if (TYPO_DOMAINS.has(domain)) return `Domínio inválido: ${domain}`

  // Precisa ter pelo menos um ponto no domínio
  if (!domain.includes(".")) return "Domínio sem TLD válido"

  // Extrai TLD (pode ser composto: .com.br)
  const parts = domain.split(".")
  const tld = parts.slice(-1)[0]
  const tld2 = parts.slice(-2).join(".")

  if (!VALID_TLDS.has(tld) && !VALID_TLDS.has(tld2)) {
    return `Domínio sem TLD reconhecido: .${tld}`
  }

  return ""
}

// ─── Exibição estilizada do valor com centavos em destaque ──────────────────
function CurrencyValue({
  value,
  className = "",
  size = "lg",
}: {
  value: string | number
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  const n = typeof value === "string" ? parseFloat(value) : value
  if (!n || isNaN(n)) return <span className={className}>R$ 0,00</span>

  const formatted = n.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  // Separa inteiro e centavos
  const lastComma = formatted.lastIndexOf(",")
  const intPart = formatted.slice(0, lastComma)
  const centsPart = formatted.slice(lastComma) // ",00"

  const intSizes: Record<string, string> = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
  }
  const centSizes: Record<string, string> = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  return (
    <span className={`inline-flex items-baseline gap-0.5 ${className}`}>
      <span className="text-xs font-medium opacity-70 mr-0.5">R$</span>
      <span className={`font-bold tabular-nums ${intSizes[size]}`}>
        {intPart}
      </span>
      <span className={`font-semibold opacity-80 ${centSizes[size]}`}>
        {centsPart}
      </span>
    </span>
  )
}

export function SimulatorForm() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const [type, setType] = useState("imovel")
  const [creditValue, setCreditValue] = useState(200000)
  const [installments, setInstallments] = useState("120")
  const [monthlyPayment, setMonthlyPayment] = useState("0")
  const [monthlyContribution, setMonthlyContribution] = useState(0)
  const [cartaMinima, setCartaMinima] = useState(false)
  const [accordionValue, setAccordionValue] = useState("tipo")

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [cartas, setCartas] = useState<CartaContemplada[]>([])

  useEffect(() => {
    // Só busca as cartas quando o usuário avança para a etapa de contato
    // (isFlipped), não em toda visita à home — a maioria nunca chega lá.
    if (!isFlipped) return
    fetch("/api/contempladas")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setCartas(Array.isArray(data) ? data : []))
      .catch(() => setCartas([]))
  }, [isFlipped])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const utmSource = params.get("utm_source") || "direct"
    const utmMedium = params.get("utm_medium") || "none"
    const utmCampaign = params.get("utm_campaign") || "none"

    localStorage.setItem(
      "lead_source",
      JSON.stringify({
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        timestamp: new Date().toISOString(),
      }),
    )
  }, [])

  // =============================================
  // CÁLCULO DE PARCELA POR REGRAS DE NEGÓCIO
  // =============================================
  useEffect(() => {
    const credit = type === "investimento" ? monthlyContribution : creditValue

    if (!credit || credit <= 0) {
      setMonthlyPayment("0")
      setCartaMinima(false)
      setInstallments("180")
      return
    }

    if (type === "imovel") {
      if (credit <= 100_000) {
        setCartaMinima(true)
        setMonthlyPayment("0")
        setInstallments("180")
      } else if (credit <= 199_999.99) {
        setCartaMinima(false)
        const divisor = 180
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.23) / divisor / 2).toFixed(2))
      } else if (credit <= 499_999.99) {
        setCartaMinima(false)
        const divisor = 200
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.23) / divisor / 2).toFixed(2))
      } else if (credit <= 1_500_000) {
        setCartaMinima(false)
        const divisor = 220
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.23) / divisor / 2).toFixed(2))
      } else {
        setCartaMinima(false)
        const divisor = 240
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.24) / divisor / 2).toFixed(2))
      }
    } else if (type === "veiculo") {
      if (credit <= 30_000) {
        setCartaMinima(true)
        setMonthlyPayment("0")
        setInstallments("100")
      } else if (credit <= 100_000) {
        setCartaMinima(false)
        const divisor = 100
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.16) / divisor / 2).toFixed(2))
      } else if (credit <= 399_999.99) {
        setCartaMinima(false)
        const divisor = 120
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.16) / divisor / 2).toFixed(2))
      } else {
        setCartaMinima(false)
        const divisor = 140
        setInstallments(String(divisor))
        setMonthlyPayment(((credit * 1.16) / divisor / 2).toFixed(2))
      }
    } else if (type === "investimento") {
      setCartaMinima(false)
      if (credit < 341.5) {
        setInstallments("180")
        setMonthlyPayment((341.5 * 292.8257687).toFixed(2))
      } else if (credit <= 614.99) {
        setInstallments("180")
        setMonthlyPayment((credit * 292.8257687).toFixed(2))
      } else if (credit <= 1_397.0) {
        setInstallments("200")
        setMonthlyPayment((credit * 325.203252).toFixed(2))
      } else if (credit <= 2_795.46) {
        setInstallments("220")
        setMonthlyPayment((credit * 357.7228792).toFixed(2))
      } else {
        setInstallments("240")
        setMonthlyPayment((credit * 387.0965245).toFixed(2))
      }
    }
  }, [creditValue, monthlyContribution, type])

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3")
    }
    return numbers.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
  }

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (value.length < 3) return "Nome deve ter pelo menos 3 caracteres"
        if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(value))
          return "Nome deve conter apenas letras"
        return ""
      case "email":
        return validateEmail(value)
      case "phone":
        const numbers = value.replace(/\D/g, "")
        if (numbers.length < 10)
          return "Telefone deve ter pelo menos 10 dígitos"
        return ""
      default:
        return ""
    }
  }

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value
    if (field === "phone") {
      formattedValue = formatPhone(value)
    }
    setFormData({ ...formData, [field]: formattedValue })
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: "" })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some((error) => error !== "")) {
      setAccordionValue("contato")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/simulator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          creditValue: String(creditValue),
          installments,
          monthlyPayment,
          cartaMinima,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        }),
      })

      if (!response.ok) throw new Error("Erro ao enviar simulação")

      setShowSuccess(true)

      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "" })
        setIsFlipped(false)
        setShowSuccess(false)
        setShowResult(true)
        setAccordionValue("tipo")
      }, 1500)
    } catch (error) {
      console.error(error)
      alert("Erro ao enviar sua simulação. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleFlip() {
    setAccordionValue("contato")
    setIsFlipped(true)
  }

  const typeDescriptions = {
    imovel: "Residencial, comercial, terreno, rural e energia solar.",
    veiculo: "Automóvel, moto e veículos pesados.",
    investimento: "Alavancagem e aumento patrimonial",
  }

  const displayCredit =
    type === "investimento" ? monthlyContribution : creditValue

  const typeLabel =
    type === "imovel" ? "Imóvel" : type === "veiculo" ? "Veículo" : "Investimento"

  // Para investimento, "displayCredit" é o aporte mensal — o valor
  // comparável ao crédito de uma carta é o patrimônio estimado, que fica
  // em monthlyPayment nesse caso (ver cálculo de negócio acima).
  const valorReferenciaCarta =
    type === "investimento" ? parseFloat(monthlyPayment) || 0 : displayCredit

  // Entre as cartas disponíveis do mesmo segmento e dentro da margem de
  // tolerância, ordena da mais próxima do valor simulado para a mais distante.
  const cartasRecomendadas = useMemo(() => {
    if (!valorReferenciaCarta) return []

    const min = valorReferenciaCarta * (1 - CREDIT_MATCH_TOLERANCE)
    const max = valorReferenciaCarta * (1 + CREDIT_MATCH_TOLERANCE)

    return cartas
      .filter(
        (c) =>
          c.segmento === type &&
          c.status === "disponivel" &&
          c.credito >= min &&
          c.credito <= max,
      )
      .sort(
        (a, b) =>
          Math.abs(a.credito - valorReferenciaCarta) -
          Math.abs(b.credito - valorReferenciaCarta),
      )
  }, [cartas, type, valorReferenciaCarta])

  const whatsappMsg = encodeURIComponent(
    `Olá! Simulei um consórcio de ${typeLabel} com crédito de ${formatCurrency(
      displayCredit,
    )} em ${installments}x e gostaria de receber uma proposta.`,
  )
  const whatsappLink = `${siteContent.company.social.whatsapp}?text=${whatsappMsg}`

  return (
    <>
      {/* Cross-browser styles */}
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        /* O blur vive num pseudo-elemento decorativo (::before), isolado do
           conteúdo real via isolation: isolate + z-index negativo. Isso evita
           o bug do WebKit/Safari em que ícones e textos somem dentro de um
           elemento com backdrop-filter assim que o React re-renderiza os
           filhos (ex: trocar de aba, abrir/fechar o accordion) — o Safari
           às vezes falha em recompor o layer do backdrop-filter junto com o
           novo conteúdo. Com o blur isolado num layer próprio sem filhos
           interativos, esse recompositing deixa de ser necessário.
           Ref: https://bugs.webkit.org/show_bug.cgi?id=228027 */
        .simulator-card-inner {
          position: relative;
          isolation: isolate;
          background-color: transparent;
        }
        .simulator-card-inner::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          border-radius: inherit;
          background-color: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        /* Safari iOS */
        @supports (-webkit-touch-callout: none) {
          .simulator-card-inner::before { background-color: rgba(255,255,255,0.92); }
        }

        /* Firefox */
        @-moz-document url-prefix() {
          .simulator-card-inner::before {
            background-color: rgba(255,255,255,0.95);
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
          }
        }

        /* Garante que imagens de fundo não somem no desktop */
        .hero-img { will-change: opacity; }

        /* Evita que ícones e texto somam (desapareçam) quando ficam dentro de um
           elemento com backdrop-filter + transform. Ocorre no Chrome, mas
           também no Firefox/Safari ao abrir e fechar o accordion, pois os
           ícones do AccordionTrigger e o conteúdo das TabsTrigger não tinham
           camada de composição própria. No Safari isso chega a apagar o
           texto e o ícone inteiros dos tabs "Imóvel/Veículo/Investimento". */
        .simulator-card-inner [data-slot="accordion-trigger"] svg,
        .simulator-card-inner [data-slot="accordion-content"] svg,
        .simulator-card-inner [role="tab"] svg {
          transform: translateZ(0);
        }
        .simulator-card-inner [data-slot="tabs-trigger"] {
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-end"
      >
        <Card className="simulator-card-inner w-full sm:w-9/12 shadow-2xl border-2">
          <CardHeader className="space-y-2 pb-4">
            <CardTitle className="text-2xl font-bold">
              Faça sua simulação
            </CardTitle>
            <CardDescription className="text-sm">
              Calcule sua parcela mensal e receba uma proposta personalizada
            </CardDescription>
          </CardHeader>

          <CardContent>
            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="py-8 text-center space-y-3"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
                  </motion.div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-green-600">
                      Simulação enviada!
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Nossa equipe entrará em contato em breve.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit}>
                  <div className="relative w-full">
                    {/* FRONT */}
                    <div className={isFlipped ? "hidden" : "block"}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <Accordion
                          type="single"
                          collapsible
                          value={accordionValue}
                          onValueChange={setAccordionValue}
                          className="space-y-4"
                        >
                          {/* Tipo de Consórcio */}
                          <AccordionItem
                            value="tipo"
                            className="border border-zinc-400 rounded-lg px-4 bg-white"
                          >
                            <AccordionTrigger className="hover:no-underline py-3">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  <Calculator className="h-4 w-4 text-primary" />
                                </div>
                                <div className="text-left">
                                  <div className="font-semibold text-sm">
                                    Tipo de Consórcio
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {
                                      typeDescriptions[
                                        type as keyof typeof typeDescriptions
                                      ]
                                    }
                                  </div>
                                </div>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 px-1 pt-2 bg-white">
                              <Tabs
                                value={type}
                                onValueChange={(v) => {
                                  setType(v)
                                }}
                                className="bg-white"
                              >
                                <TabsList className="grid grid-cols-3 w-full h-auto p-1 gap-2">
                                  <TabsTrigger
                                    value="imovel"
                                    className="flex flex-col gap-1.5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground cursor-pointer"
                                  >
                                    <Building2 className="h-4 w-4" />
                                    <span className="text-xs font-medium">
                                      Imóvel
                                    </span>
                                  </TabsTrigger>
                                  <TabsTrigger
                                    value="veiculo"
                                    className="flex flex-col gap-1.5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground cursor-pointer"
                                  >
                                    <Car className="h-4 w-4" />
                                    <span className="text-xs font-medium">
                                      Veículo
                                    </span>
                                  </TabsTrigger>
                                  <TabsTrigger
                                    value="investimento"
                                    className="flex flex-col gap-1.5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground cursor-pointer"
                                  >
                                    <ChartNoAxesCombined className="h-4 w-4" />
                                    <span className="text-xs font-medium">
                                      Investimento
                                    </span>
                                  </TabsTrigger>
                                </TabsList>
                              </Tabs>
                            </AccordionContent>
                          </AccordionItem>

                          {/* Valores */}
                          <AccordionItem
                            value="valores"
                            className="border border-zinc-400 rounded-lg px-4 bg-white"
                          >
                            <AccordionTrigger className="hover:no-underline py-3">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  <DollarSign className="h-4 w-4 text-primary" />
                                </div>
                                <div className="text-left">
                                  <div className="font-semibold text-sm">
                                    {type === "investimento"
                                      ? "Aporte Mensal"
                                      : "Valores"}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {formatCurrency(creditValue) ||
                                      formatCurrency(displayCredit)}
                                    {type === "investimento" ? "/mês" : ""}
                                  </div>
                                </div>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4 pt-2 px-1 space-y-4 bg-white">
                              {type === "investimento" ? (
                                <div className="space-y-2">
                                  <Label className="text-sm font-medium text-zinc-700">
                                    Valor de Aporte Mensal
                                  </Label>
                                  <CurrencyInput
                                    value={monthlyContribution}
                                    onChange={(v) => setMonthlyContribution(v)}
                                    placeholder="R$ 0,00"
                                  />
                                  <p className="text-xs font-medium text-primary">
                                    {formatCurrency(monthlyContribution)}/mês
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <Label className="text-sm font-medium text-zinc-700">
                                    Valor do Crédito
                                  </Label>
                                  <CurrencyInput
                                    value={creditValue}
                                    onChange={(v) => setCreditValue(v)}
                                    placeholder="R$ 0,00"
                                  />
                                </div>
                              )}
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>

                        <Button
                          onClick={handleFlip}
                          type="button"
                          className="w-full h-11 text-sm font-semibold"
                          size="lg"
                        >
                          Simular
                        </Button>

                        <p className="text-xs text-muted-foreground text-center leading-relaxed">
                          Ao enviar, você concorda com nossa{" "}
                          <Link
                            className="underline text-primary"
                            href="/privacidade"
                          >
                            política de privacidade
                          </Link>
                        </p>
                      </motion.div>
                    </div>

                    {/* BACK */}
                    <div className={isFlipped ? "block" : "hidden"}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <Accordion
                          type="single"
                          collapsible
                          value={accordionValue}
                          onValueChange={setAccordionValue}
                          className="space-y-4"
                        >
                          <AccordionItem
                            value="contato"
                            className="border border-zinc-400 rounded-lg px-4"
                          >
                            <AccordionTrigger className="hover:no-underline py-3">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  <User className="h-4 w-4 text-primary" />
                                </div>
                                <div className="text-left">
                                  <div className="font-semibold text-sm">
                                    Seus dados
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {formData.name ||
                                      "Preencha para receber proposta"}
                                  </div>
                                </div>
                              </div>
                            </AccordionTrigger>

                            <AccordionContent className="pb-4 pt-2 px-1 space-y-3">
                              <div className="space-y-2">
                                <Label
                                  htmlFor="name"
                                  className="text-sm font-medium"
                                >
                                  Nome Completo *
                                </Label>
                                <Input
                                  id="name"
                                  placeholder="Digite seu nome completo"
                                  value={formData.name}
                                  onChange={(e) =>
                                    handleInputChange("name", e.target.value)
                                  }
                                  required
                                  className={`h-10 ${errors.name ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                />
                                {errors.name && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-red-500"
                                  >
                                    {errors.name}
                                  </motion.p>
                                )}
                              </div>

                              <div className="space-y-2">
                                <Label
                                  htmlFor="email"
                                  className="text-sm font-medium"
                                >
                                  E-mail *
                                </Label>
                                <Input
                                  id="email"
                                  type="email"
                                  placeholder="seu@email.com"
                                  value={formData.email}
                                  onChange={(e) =>
                                    handleInputChange("email", e.target.value)
                                  }
                                  required
                                  className={`h-10 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                />
                                {errors.email && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-red-500"
                                  >
                                    {errors.email}
                                  </motion.p>
                                )}
                              </div>

                              <div className="space-y-2">
                                <Label
                                  htmlFor="phone"
                                  className="text-sm font-medium"
                                >
                                  Telefone *
                                </Label>
                                <Input
                                  id="phone"
                                  type="tel"
                                  placeholder="(00) 00000-0000"
                                  value={formData.phone}
                                  onChange={(e) =>
                                    handleInputChange("phone", e.target.value)
                                  }
                                  required
                                  className={`h-10 ${errors.phone ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                />
                                {errors.phone && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-red-500"
                                  >
                                    {errors.phone}
                                  </motion.p>
                                )}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>

                        <Button
                          type="submit"
                          className="w-full text-sm font-semibold"
                          size="lg"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2
                                className="mr-2 h-4 w-4"
                                style={{ animation: "spin 1s linear infinite" }}
                              />
                              Enviando...
                            </>
                          ) : (
                            "Ver resultado"
                          )}
                        </Button>

                        <div className="flex items-center justify-center">
                          <Button
                            size="sm"
                            type="button"
                            variant="ghost"
                            onClick={() => {
                              setIsFlipped(false)
                              setAccordionValue("tipo")
                            }}
                          >
                            Voltar
                          </Button>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Dialog de resultado */}
        <Dialog open={showResult} onOpenChange={setShowResult}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Resultado da simulação</DialogTitle>
            </DialogHeader>

            <div className="space-y-5">
              {/* Tipo */}
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <p className="text-sm text-muted-foreground">Tipo</p>
                <p className="font-semibold capitalize">
                  {type === "imovel"
                    ? "Imóvel"
                    : type === "veiculo"
                      ? "Veículo"
                      : "Investimento"}
                </p>
              </div>

              {type === "investimento" ? (
                <>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <p className="text-sm text-muted-foreground">
                      Aporte Mensal
                    </p>
                    <CurrencyValue
                      value={
                        monthlyContribution < 341.5
                          ? 341.5
                          : monthlyContribution
                      }
                      size="md"
                      className="text-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <p className="text-sm text-muted-foreground">Prazo</p>
                    <p className="font-semibold">{installments} meses</p>
                  </div>
                  <div className="py-3 bg-primary/5 rounded-xl px-4">
                    <p className="text-xs text-muted-foreground mb-1">
                      Patrimônio estimado ao final
                    </p>
                    <CurrencyValue
                      value={monthlyPayment}
                      size="lg"
                      className="text-primary"
                    />
                  </div>
                </>
              ) : cartaMinima ? (
                <>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <p className="text-sm text-muted-foreground">Crédito</p>
                    <CurrencyValue value={creditValue} size="md" />
                  </div>
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm font-semibold text-amber-800">
                      Para esse valor, temos uma carta{" "}
                      {type === "imovel"
                        ? "de R$ 100.000,00"
                        : "de R$ 30.000,00"}
                      .
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      Entre em contato para receber condições personalizadas.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <p className="text-sm text-muted-foreground">Crédito</p>
                    <CurrencyValue value={creditValue} size="md" />
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <p className="text-sm text-muted-foreground">Prazo</p>
                    <p className="font-semibold">{installments} meses</p>
                  </div>

                  {/* Meia Parcela em destaque */}
                  <div className="py-3 bg-primary/5 rounded-xl px-4 space-y-2">
                    <div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Meia Parcela
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            Até a contemplação
                          </p>
                        </div>
                        <CurrencyValue
                          value={monthlyPayment}
                          size="lg"
                          className="text-primary"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-primary/10">
                      <p className="text-xs text-muted-foreground">
                        Parcela integral
                      </p>
                      <CurrencyValue
                        value={parseFloat(monthlyPayment) * 2}
                        size="sm"
                        className="text-muted-foreground"
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    *Valor aproximado incluindo taxa administrativa
                  </p>
                </>
              )}

              {cartasRecomendadas.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Cartas contempladas disponíveis para você
                  </p>
                  <Carousel opts={{ align: "start" }} className="w-full">
                    <CarouselContent className="-ml-2">
                      {cartasRecomendadas.map((carta) => (
                        <CarouselItem key={carta.id} className="pl-2 basis-[82%]">
                          <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-lg space-y-1 h-full flex flex-col">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-sm font-semibold text-gray-800">
                                Cód. {carta.codCota}
                              </p>
                              <span
                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${statusColor.disponivel}`}
                              >
                                {statusLabel.disponivel}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400">
                              {carta.administradora}
                            </p>
                            <p className="text-sm font-bold text-[#194189]">
                              {formatCurrency(carta.credito)}
                            </p>
                            <p className="text-xs text-gray-500">
                              {carta.numParcelas}x de{" "}
                              {formatCurrency(carta.valorParcela)}
                            </p>
                            <Link
                              href={`/contempladas?carta=${carta.id}`}
                              className="block pt-2 mt-auto"
                            >
                              <Button
                                size="sm"
                                className="w-full bg-[#194189] text-white hover:bg-[#0f2d6b]"
                              >
                                Ver esta carta
                              </Button>
                            </Link>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    {cartasRecomendadas.length > 1 && (
                      <>
                        <CarouselPrevious className="left-1 size-6 top-1/2 -translate-y-1/2" />
                        <CarouselNext className="right-1 size-6 top-1/2 -translate-y-1/2" />
                      </>
                    )}
                  </Carousel>
                </div>
              ) : (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm font-semibold text-amber-800">
                    Consultar valores disponíveis
                  </p>
                  <p className="text-xs text-amber-700 mt-1">
                    No momento não temos uma carta contemplada pronta com esse
                    perfil. Fale com um consultor para ver as melhores opções.
                  </p>
                </div>
              )}

              <Link href={whatsappLink} target="_blank" className="block">
                <Button className="w-full">Falar com um consultor</Button>
              </Link>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setShowResult(false)}
              >
                Refazer simulação
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </>
  )
}

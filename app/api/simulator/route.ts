import { Resend } from "resend"
import { SimulatorTemplate } from "@/content/emails/templates/simulator-template"
import { NextResponse } from "next/server"
import crypto from "crypto"
import { simulations } from "@/fake-db"

export const runtime = "nodejs"

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      type,
      creditValue,
      installments,
      name,
      email,
      phone,
    } = body

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Dados obrigatórios não informados" },
        { status: 400 }
      )
    }

    // =========================
    // 🔥 RECALCULO BACKEND (NÃO CONFIE NO FRONT)
    // =========================
    const credit = Number(creditValue) || 0
    let months = Number(installments) || 1
    let monthlyPayment = 0
    let cartaMinima = false
    let patrimonioEstimado: number | null = null

    if (type === "imovel") {
      if (credit <= 100_000) {
        cartaMinima = true
        months = 180
      } else if (credit <= 199_999.99) {
        months = 180
        monthlyPayment = (credit * 1.23) / months / 2
      } else if (credit <= 499_999.99) {
        months = 200
        monthlyPayment = (credit * 1.23) / months / 2
      } else if (credit <= 1_500_000) {
        months = 220
        monthlyPayment = (credit * 1.23) / months / 2
      } else {
        months = 240
        monthlyPayment = (credit * 1.24) / months / 2
      }
    } else if (type === "veiculo") {
      if (credit <= 30_000) {
        cartaMinima = true
        months = 100
      } else if (credit <= 100_000) {
        months = 100
        monthlyPayment = (credit * 1.16) / months / 2
      } else if (credit <= 399_999.99) {
        months = 120
        monthlyPayment = (credit * 1.16) / months / 2
      } else {
        months = 140
        monthlyPayment = (credit * 1.16) / months / 2
      }
    } else if (type === "investimento") {
      const aporte = credit < 341.50 ? 341.50 : credit
      if (aporte <= 614.99) {
        months = 180
        patrimonioEstimado = aporte * 292.8257687
      } else if (aporte <= 1_397.00) {
        months = 200
        patrimonioEstimado = aporte * 325.2032520
      } else if (aporte <= 2_795.46) {
        months = 220
        patrimonioEstimado = aporte * 357.7228792
      } else {
        months = 240
        patrimonioEstimado = aporte * 387.0965245
      }
    }

    // =========================
    // 🔥 GERAR ID (SIMULAÇÃO)
    // =========================
    const id = crypto.randomUUID()

    // =========================
    // 🔥 AQUI VOCÊ DEVERIA SALVAR (DB)
    // =========================
    // Exemplo (pseudo):
    simulations.set(id, {
      id,
      type,
      credit,
      months,
      monthlyPayment,
      cartaMinima,
      patrimonioEstimado,
      name,
      email,
      phone,
    })

    // =========================
    // EMAIL
    // =========================
    let parcelaMensalLabel: string
    if (type === "investimento") {
      parcelaMensalLabel = patrimonioEstimado
        ? `Patrimônio estimado: ${formatCurrency(patrimonioEstimado)}`
        : "N/A"
    } else if (cartaMinima) {
      parcelaMensalLabel = `Carta mínima (${type === "imovel" ? "R$ 100.000" : "R$ 30.000"})`
    } else {
      parcelaMensalLabel = formatCurrency(monthlyPayment)
    }

    const emailHtml = SimulatorTemplate({
      tipoConsorcio: mapTipoConsorcio(type),
      valorCredito: formatCurrency(credit),
      parcelas: months,
      parcelaMensal: parcelaMensalLabel,
      nome: name,
      email,
      telefone: phone,
    })

    // Falha no envio do e-mail não deve derrubar a simulação, que já foi
    // calculada e salva acima — só registra o erro e segue.
    try {
      if (resend) {
        const response = await resend.emails.send({
          from: "Atona <onboarding@resend.dev>",
          to: ["armando2019ti@gmail.com"],
          subject: "Nova simulação de consórcio - Atona",
          html: emailHtml,
        })

        if (response.error) {
          console.error("Erro Resend:", response.error)
        }
      }
    } catch (err) {
      console.error("Erro ao enviar e-mail via Resend:", err)
    }

    // =========================
    // 🔥 RESPOSTA CORRETA
    // =========================
    return NextResponse.json({
      id,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}

// =========================
// HELPERS
// =========================

function mapTipoConsorcio(type: string) {
  const map: Record<string, string> = {
    imovel: "Imóvel",
    veiculo: "Veículo",
    investimento: "Investimento",
  }

  return map[type] ?? "Não informado"
}

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}
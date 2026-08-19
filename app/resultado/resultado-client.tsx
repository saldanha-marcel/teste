"use client"

import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { siteContent } from "@/content/site-content"

export default function ResultadoClient() {
  const params = useSearchParams()

  const type = params.get("type")
  const credit = params.get("credit")
  const installments = params.get("installments")
  const monthly = params.get("monthly")

  const formatCurrency = (value: string | null) => {
    const number = Number(value) || 0
    return number.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle>Resultado da simulação</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Tipo</p>
            <p className="font-semibold">{type}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Crédito</p>
            <p className="font-semibold">
              {formatCurrency(credit)}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Parcelas</p>
            <p className="font-semibold">{installments}x</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Parcela estimada</p>
            <p className="text-xl font-bold text-primary">
              {formatCurrency(monthly)}
            </p>
          </div>

          <Link
            href={`${siteContent.company.social.whatsapp}?text=${encodeURIComponent(
              `Olá! Simulei um consórcio de ${type} com crédito de ${formatCurrency(
                credit,
              )} em ${installments}x e gostaria de receber uma proposta.`,
            )}`}
            target="_blank"
            className="block"
          >
            <Button className="w-full">Quero receber proposta</Button>
          </Link>

          <Link href="/">
            <Button variant="ghost" className="w-full">
              Refazer simulação
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
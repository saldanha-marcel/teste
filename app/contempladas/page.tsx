import type { Metadata } from "next"
import { Suspense } from "react"
import ContempladosClientPage from "./contempladas-client"

export const metadata: Metadata = {
  title: "Cartas Contempladas | ATONA Investimentos",
  description:
    "Encontre cartas de consórcio contempladas de imóvel e veículo com crédito imediato. Filtros por valor, parcela, categoria e situação. Negocie diretamente com a Atona Investimentos.",
  keywords:
    "cartas contempladas, consórcio contemplado, carta de imóvel, carta de veículo, consórcio com lance, crédito imediato",
  openGraph: {
    title: "Cartas Contempladas | ATONA Investimentos",
    description:
      "Crédito imediato em imóvel ou veículo. Confira as cartas disponíveis e negocie com condições especiais.",
    type: "website",
    locale: "pt_BR",
  },
}

export default function ContempladosPage() {
  return (
    <Suspense fallback={null}>
      <ContempladosClientPage />
    </Suspense>
  )
}
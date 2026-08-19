import type { Metadata } from "next"
import ResultadoClient from "./resultado-client"

export const metadata: Metadata = {
  title: "Resultado da Simulação | Consórcio",
  description:
    "Confira o resultado da sua simulação de consórcio com valores de crédito, parcelas e estimativa mensal.",
}

export default function ResultadoPage() {
  return <ResultadoClient />
}
import type { Metadata } from "next"
import { TermosClientPage } from "./termos-client"

export const metadata: Metadata = {
  title: "Termos de Uso | Consórcio",
  description: "Termos de uso e condições gerais de utilização do site e serviços da Consórcio.",
}

export default function TermosPage() {
  return <TermosClientPage />
}

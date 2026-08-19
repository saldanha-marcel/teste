import type { Metadata } from "next"
import { PrivacidadeClient } from "./privacidade-client"

export const metadata: Metadata = {
  title: "Política de Privacidade | Consórcio",
  description: "Política de privacidade e proteção de dados pessoais da Consórcio, em conformidade com a LGPD.",
}

export default function PrivacidadePage() {
  return <PrivacidadeClient />
}

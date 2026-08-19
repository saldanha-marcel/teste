import type { Metadata } from "next"
import ContatoClientPage from "./contatoClientPage"

export const metadata: Metadata = {
  title: "Contato | Consórcio - Fale Conosco",
  description:
    "Entre em contato com nossa equipe de especialistas. Estamos prontos para tirar suas dúvidas sobre consórcios e ajudar você a realizar seus objetivos.",
  keywords:
    "contato consórcio, falar com consórcio, atendimento consórcio, suporte consórcio",
}

export default function ContatoPage() {
  return <ContatoClientPage />
}

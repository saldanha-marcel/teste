import type { Metadata } from "next"
import SobrePageClient from "./page.client"

export const metadata: Metadata = {
  title: "Sobre | Consórcio - Realizando Objetivos há 17 Anos",
  description:
    "Conheça a história da Consórcio, líder em consórcios de imóveis, veículos e serviços. Mais de 17 anos realizando objetivos com segurança e transparência.",
  keywords:
    "sobre consórcio, história consórcio, empresa de consórcio, consórcio confiável",
}

export default function SobrePage() {
  return <SobrePageClient />
}

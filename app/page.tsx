import type { Metadata } from "next"

import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ConsortiumTypes } from "@/components/consortium-types"
// import { StatsSection } from "@/components/stats-section"
import { HowItWorks } from "@/components/how-it-works"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { FabButton } from "@/components/fab-button"

export const metadata: Metadata = {
  title: "ATONA - Realize Seus Objetivos com Parcelas que Cabem no Bolso",
  description:
    "Conquiste seu imóvel, veículo ou serviço com consórcio. Sem juros, parcelas flexíveis e 100% seguro. Faça sua simulação gratuita agora!",
  keywords:
    "consórcio, consórcio de imóveis, consórcio de veículos, consórcio de náutico, consórcio de pesados, consórcio de investimento, consórcio de energia solar, simulação consórcio",
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <ConsortiumTypes />
      {/* <StatsSection /> */}
      <HowItWorks />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <FabButton />
    </main>
  )
}

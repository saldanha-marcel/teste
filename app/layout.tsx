import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { ReactNode, Suspense } from "react"
import "./globals.css"

import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "ATONA - Realize seus objetivos sem juros | Imóveis, Veículos e Mais",
  description:
    "Conquiste seu imóvel, veículo ou serviço com consórcio. Sem juros, parcelas flexíveis e 100% seguro. Mais de 17 anos realizando objetivos. Faça sua simulação gratuita!",
  keywords:
    "consórcio, consórcio de imóveis, consórcio de veículos, consórcio de carros, consórcio de motos, consórcio sem juros, simulação consórcio, contemplação consórcio",
  authors: [{ name: "Armando Pereira" }],
  openGraph: {
    title: "ATONA - Realize seus objetivos sem juros",
    description:
      "Conquiste seu imóvel, veículo ou serviço com parcelas que cabem no bolso. Sem juros e 100% seguro.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${poppins.variable} font-sans antialiased scroll-smooth`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}

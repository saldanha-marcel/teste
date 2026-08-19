import type { Metadata } from "next"
import BlogPostClient from "./page.client.tsx"

export const metadata: Metadata = {
  title: "Como Funciona o Consórcio: Guia Completo 2025 | Blog Consórcio",
  description:
    "Entenda de forma simples e completa como funciona o sistema de consórcio, desde a adesão até a contemplação. Guia completo atualizado para 2025.",
  keywords: "como funciona consórcio, guia consórcio, sistema de consórcio, contemplação consórcio",
}

export default function BlogPostPage() {
  return <BlogPostClient />
}

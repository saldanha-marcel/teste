import type { Metadata } from "next"
import { BlogClientPage } from "./BlogClientPage"

export const metadata: Metadata = {
  title: "Blog | Consórcio - Dicas, Guias e Novidades sobre Consórcios",
  description:
    "Aprenda tudo sobre consórcios: como funciona, vantagens, dicas para ser contemplado, comparações e muito mais. Conteúdo atualizado por especialistas.",
  keywords:
    "blog consórcio, dicas consórcio, como funciona consórcio, vantagens consórcio, consórcio contemplado, guia consórcio",
}

export default function BlogPage() {
  return <BlogClientPage />
}

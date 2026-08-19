"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"

export function BlogClientPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [searchQuery, setSearchQuery] = useState("")
  const [visiblePosts, setVisiblePosts] = useState(6)
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle")

  const categories = [
    "Todos",
    "Guias",
    "Dicas",
    "Novidades",
    "Comparações",
    "Contemplação",
  ]

  const allPosts = [
    {
      slug: "como-funciona-consorcio-completo",
      title: "Como Funciona o Consórcio: Guia Completo 2025",
      excerpt:
        "Entenda de forma simples e completa como funciona o sistema de consórcio, desde a adesão até a contemplação.",
      category: "Guias",
      date: "15 Jan 2025",
      readTime: "8 min",
      image: "person-reading-financial-documents-guide.jpg",
    },
    {
      slug: "consorcio-vs-financiamento",
      title: "Consórcio vs Financiamento: Qual a Melhor Opção?",
      excerpt:
        "Compare as vantagens e desvantagens de cada modalidade e descubra qual se encaixa melhor no seu perfil.",
      category: "Comparações",
      date: "12 Jan 2025",
      readTime: "6 min",
      image: "financial-comparison-charts-analysis.jpg",
    },
    {
      slug: "10-dicas-ser-contemplado",
      title: "10 Dicas para Aumentar suas Chances de Contemplação",
      excerpt:
        "Estratégias comprovadas para aumentar suas chances de ser contemplado mais rapidamente no consórcio.",
      category: "Dicas",
      date: "10 Jan 2025",
      readTime: "5 min",
      image: "person-celebrating-success-winning.jpg",
    },
    {
      slug: "consorcio-imovel-vale-pena",
      title: "Consórcio de Imóvel Vale a Pena em 2025?",
      excerpt:
        "Análise completa sobre as vantagens do consórcio imobiliário no cenário econômico atual.",
      category: "Guias",
      date: "8 Jan 2025",
      readTime: "7 min",
      image: "modern-house-real-estate-property.jpg",
    },
    {
      slug: "lance-consorcio-como-funciona",
      title: "Como Funciona o Lance no Consórcio?",
      excerpt:
        "Entenda os tipos de lance, quando vale a pena dar lance e como calcular o valor ideal.",
      category: "Guias",
      date: "5 Jan 2025",
      readTime: "6 min",
      image: "auction-bidding-financial-strategy.jpg",
    },
    {
      slug: "consorcio-auto-2025",
      title: "Consórcio de Automóveis: Tendências para 2025",
      excerpt:
        "Descubra as novidades e tendências do mercado de consórcio de veículos para este ano.",
      category: "Novidades",
      date: "3 Jan 2025",
      readTime: "5 min",
      image: "new-modern-car-automobile-dealership.jpg",
    },
  ]

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "Todos" || post.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const displayedPosts = filteredPosts.slice(0, visiblePosts)
  const hasMorePosts = visiblePosts < filteredPosts.length

  const handleLoadMore = () => {
    setVisiblePosts((prev) => prev + 6)
  }

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setNewsletterStatus("loading")

    // Simulate API call
    setTimeout(() => {
      console.log("[v0] Newsletter subscription:", newsletterEmail)
      setNewsletterStatus("success")
      setNewsletterEmail("")
      setTimeout(() => setNewsletterStatus("idle"), 3000)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Blog do <span className="text-primary">Consórcio</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Dicas, guias e novidades para você aproveitar ao máximo seu
              consórcio
            </p>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar artigos..."
                className="pl-12 h-12 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border sticky top-16 bg-background/95 backdrop-blur-sm z-10">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === selectedCategory ? "default" : "outline"}
                className="whitespace-nowrap"
                onClick={() => {
                  setSelectedCategory(category)
                  setVisiblePosts(6)
                }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {displayedPosts.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href={`/blog/${displayedPosts[0].slug}`}>
                <div className="grid lg:grid-cols-2 gap-8 items-center p-6 md:p-8 rounded-2xl border border-border bg-card hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
                  <div className="relative h-64 lg:h-96 rounded-xl overflow-hidden">
                    <img
                      src={
                        `/posts/${displayedPosts[0].image}` ||
                        "/placeholder.svg"
                      }
                      alt={displayedPosts[0].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                        Destaque
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                        {displayedPosts[0].category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {displayedPosts[0].date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {displayedPosts[0].readTime}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
                      {displayedPosts[0].title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {displayedPosts[0].excerpt}
                    </p>
                    <Button size="lg" className="group">
                      Ler artigo completo
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {displayedPosts.length > 1 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedPosts.slice(1).map((post, index) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link href={`/blog/${post.slug}`}>
                      <div className="group h-full rounded-xl border border-border bg-card overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={`/posts/${post.image}` || "/placeholder.svg"}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                            <span className="px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                              {post.category}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold mb-2 text-balance group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                            Ler mais
                            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Load More */}
              {hasMorePosts && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-center mt-12"
                >
                  <Button size="lg" variant="outline" onClick={handleLoadMore}>
                    Carregar mais artigos
                  </Button>
                </motion.div>
              )}
            </>
          ) : displayedPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Nenhum artigo encontrado com os filtros selecionados.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Receba Novidades por Email
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Cadastre-se e receba dicas exclusivas, guias e novidades sobre
              consórcios
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Seu melhor email"
                className="h-12"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                disabled={newsletterStatus === "loading"}
              />
              <Button
                size="lg"
                className="sm:w-auto"
                type="submit"
                disabled={newsletterStatus === "loading"}
              >
                {newsletterStatus === "loading"
                  ? "Inscrevendo..."
                  : "Inscrever-se"}
              </Button>
            </form>
            {newsletterStatus === "success" && (
              <p className="mt-4 text-sm text-green-600 font-medium">
                Inscrição realizada com sucesso!
              </p>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

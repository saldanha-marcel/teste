"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BlogPostClient() {
  const relatedPosts = [
    {
      slug: "consorcio-vs-financiamento",
      title: "Consórcio vs Financiamento: Qual a Melhor Opção?",
      image: "financial-comparison.jpg",
    },
    {
      slug: "10-dicas-ser-contemplado",
      title: "10 Dicas para Aumentar suas Chances de Contemplação",
      image: "success-celebration.png",
    },
    {
      slug: "lance-consorcio-como-funciona",
      title: "Como Funciona o Lance no Consórcio?",
      image: "auction-bidding.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <article className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Button */}
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Voltar para o blog
            </Button>
          </Link>

          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                Guias
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                15 Jan 2025
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />8 min de leitura
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Como Funciona o Consórcio: Guia Completo 2025
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Entenda de forma simples e completa como funciona o sistema de
              consórcio, desde a adesão até a contemplação.
            </p>

            {/* Share Buttons */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">Compartilhar:</span>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 bg-transparent"
              >
                <Facebook className="h-4 w-4" />
                Facebook
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 bg-transparent"
              >
                <Twitter className="h-4 w-4" />
                Twitter
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="gap-2 bg-transparent"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Button>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-12 rounded-2xl overflow-hidden"
          >
            <img
              src="/posts/person-reading-financial-documents-guide.jpg"
              alt="Como funciona o consórcio"
              className="w-full h-auto"
            />
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            <h2>O que é Consórcio?</h2>
            <p>
              O consórcio é uma modalidade de compra programada que reúne um
              grupo de pessoas com o mesmo objetivo: adquirir um bem (imóvel,
              veículo, serviço) ou uma quantia em dinheiro. Diferente do
              financiamento, no consórcio você não paga juros, apenas uma taxa
              de administração.
            </p>

            <h2>Como Funciona na Prática?</h2>
            <p>
              O processo do consórcio pode ser dividido em algumas etapas
              principais:
            </p>

            <h3>1. Adesão ao Grupo</h3>
            <p>
              Primeiro, você escolhe o bem que deseja adquirir e o valor da
              carta de crédito. Em seguida, adere a um grupo de consórcio, que é
              formado por outras pessoas com o mesmo objetivo. Cada grupo tem um
              prazo determinado de duração, geralmente entre 60 e 200 meses.
            </p>

            <h3>2. Pagamento das Parcelas</h3>
            <p>
              Mensalmente, todos os participantes do grupo pagam suas parcelas.
              Esse valor é composto por: uma parte destinada ao fundo comum (que
              será usado para contemplar os participantes), a taxa de
              administração da empresa de consórcio, e o fundo de reserva (para
              cobrir eventuais inadimplências).
            </p>

            <h3>3. Contemplação</h3>
            <p>
              A contemplação é o momento em que você recebe sua carta de
              crédito. Existem duas formas:
            </p>
            <ul>
              <li>
                <strong>Sorteio:</strong> Mensalmente são realizados sorteios
                para contemplar participantes de forma aleatória.
              </li>
              <li>
                <strong>Lance:</strong> Você pode oferecer um lance (valor
                adicional) para aumentar suas chances de ser contemplado antes
                do sorteio.
              </li>
            </ul>

            <h3>4. Utilização do Crédito</h3>
            <p>
              Após ser contemplado, você recebe a carta de crédito e pode
              utilizá-la para adquirir o bem desejado. A administradora faz o
              pagamento diretamente ao vendedor, e você continua pagando as
              parcelas mensais até o final do grupo.
            </p>

            <h2>Vantagens do Consórcio</h2>
            <ul>
              <li>
                <strong>Sem juros:</strong> Você paga apenas a taxa de
                administração, que é muito menor que os juros de um
                financiamento.
              </li>
              <li>
                <strong>Flexibilidade:</strong> Pode escolher o valor da parcela
                de acordo com seu orçamento.
              </li>
              <li>
                <strong>Planejamento:</strong> Ideal para quem pode esperar e
                quer economizar no longo prazo.
              </li>
              <li>
                <strong>Valorização:</strong> Seu crédito é corrigido pela
                inflação, acompanhando a valorização do bem.
              </li>
            </ul>

            <h2>Pontos de Atenção</h2>
            <p>
              É importante entender que o consórcio não é uma compra imediata.
              Você precisa aguardar a contemplação, seja por sorteio ou lance.
              Por isso, é ideal para quem tem planejamento financeiro e pode
              esperar pelo momento certo.
            </p>

            <h2>Conclusão</h2>
            <p>
              O consórcio é uma excelente alternativa para quem busca realizar o
              sonho da casa própria ou do carro novo de forma planejada e
              econômica. Com disciplina e planejamento, você pode conquistar seu
              objetivo pagando muito menos do que em um financiamento
              tradicional.
            </p>

            <div className="not-prose mt-12 p-6 rounded-xl bg-primary/10 border border-primary/20">
              <h3 className="text-2xl font-bold mb-4">
                Pronto para começar seu consórcio?
              </h3>
              <p className="text-muted-foreground mb-6">
                Faça uma simulação gratuita e descubra qual o melhor plano para
                você.
              </p>
              <Link href="/#simulador">
                <Button size="lg">Fazer Simulação Gratuita</Button>
              </Link>
            </div>
          </motion.div>

          {/* Author Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-xl border border-border bg-card"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground">
                EC
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Equipe Consórcio</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Nossa equipe de especialistas em consórcios está sempre
                  trazendo conteúdo atualizado e relevante para ajudar você a
                  tomar as melhores decisões financeiras.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Related Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-8">
              Artigos Relacionados
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <div className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={
                          `/related-posts/${post.image}` || "/placeholder.svg"
                        }
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-balance group-hover:text-primary transition-colors">
                        {post.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

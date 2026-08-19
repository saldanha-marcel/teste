"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Users, Award, Shield, Heart } from "lucide-react"

export default function SobrePageClient() {
  const values = [
    {
      icon: Shield,
      title: "Transparência",
      description:
        "Atuamos com total transparência e segurança, garantindo que o cliente compreenda plenamente as características do investimento e tenha base para tomar decisões conscientes e bem-informadas.",
    },
    {
      icon: Heart,
      title: "Responsabilidade",
      description:
        "Nosso compromisso é respeitar, acima de tudo, o valor do investimento do cliente. Atuamos de forma ética e diligente, assegurando que os interesses do cliente estejam sempre em primeiro lugar.",
    },
    {
      icon: Users,
      title: "Relacionamento",
      description:
        "Valorizamos a conexão genuína. A partir de um relacionamento próximo e pautado na confiança, apresentamos as soluções mais adequadas e acompanhamos o cliente ao longo de toda a sua jornada.",
    },
    {
      icon: Award,
      title: "Excelência",
      description:
        "Buscamos continuamente conhecimento, aprimoramento e inovação, para oferecer as melhores soluções e garantir um atendimento de excelência em cada etapa do relacionamento.",
    },
  ]

  const milestones = [
    {
      year: "1995",
      title: "Fundação",
      description: "Início das operações com consórcio de automóveis",
    },
    {
      year: "2000",
      title: "Expansão",
      description: "Lançamento de consórcio de imóveis",
    },
    {
      year: "2010",
      title: "Crescimento",
      description: "Mais de 50.000 clientes atendidos",
    },
    {
      year: "2015",
      title: "Inovação",
      description: "Plataforma digital de simulação e contratação",
    },
    {
      year: "2020",
      title: "Liderança",
      description: "Reconhecidos como referência no mercado",
    },
    {
      year: "2025",
      title: "Presente",
      description: "Mais de 200.000 objetivos realizados",
    },
  ]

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
              Realizando Objetivos há Mais de{" "}
              <span className="text-primary">17 Anos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-left">
              Trazendo à tona o potencial de realização de pessoas e empresas há
              mais de 17 anos.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-left">
              Em parceria com uma das maiores administradoras de consórcio do
              Brasil, com mais de 17 anos de história e milhares de clientes
              satisfeitos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                QUEM SOMOS
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  A <strong>Atona Investimentos</strong> é fruto de mais de{" "}
                  <strong>
                    17 anos de experiência no mercado de investimentos por meio
                    de consórcios
                  </strong>
                  , construída a partir de uma trajetória sólida, prática e
                  orientada a resultados.
                </p>
                <p>
                  Seu sócio-fundador, <strong>Cléo Terme</strong> , iniciou sua
                  carreira aos 19 anos como vendedor e, em apenas um ano, foi
                  promovido a <strong>Gerente Comercial</strong> da unidade de
                  Caxias do Sul/RS. Nesse período, formou e liderou uma equipe
                  de vendas de alta performance, multiplicando resultados e
                  viabilizando a conquista de objetivos financeiros e
                  patrimoniais de pessoas e empresas em toda a região da Serra
                  Gaúcha.
                </p>
                <p>
                  Na sequência, foi promovido a{" "}
                  <strong>Coordenador Regional</strong> e, posteriormente, a {" "}
                  <strong>Supervisor</strong> na <strong>HS Consórcios</strong>{" "}
                  , passando a integrar o time nacional de treinamentos que
                  percorreu o Brasil na formação e capacitação de parceiros
                  especializados na atuação com consórcios.
                </p>
                <p>
                  Há três anos, em parceria com <strong>Maicon Cardoso</strong>, que carrega longa experiência em vendas e gestão comercial no segmento do varejo, decidiu fundar a <strong>Atona Investimentos</strong> com o propósito de retomar o contato direto com os clientes — como no início da carreira — agora respaldado por uma bagagem técnica consolidada e por uma visão estratégica aprofundada sobre a <strong>versatilidade do consórcio como ferramenta de planejamento e realização de objetivos diversos</strong>.
                </p>
                <p>
                  A <strong>Atona Investimentos</strong> atua apresentando soluções compatíveis com <strong>diferentes perfis de investidores e diferentes momentos de vida</strong>, atendendo desde quem está dando os primeiros passos no mundo dos investimentos até aqueles que já alcançaram a construção de patrimônio e riqueza.
                </p>
                <p>
                  Amparada em princípios como{" "}
                  <strong>transparência, confiança e responsabilidade</strong>,
                  e na convicção de que todos têm potencial para realizar seus
                  objetivos quando bem orientados, a <strong>Atona</strong> se
                  propõe a ser <strong>um suporte estratégico</strong>,
                  impulsionando decisões conscientes e sustentáveis para seus
                  clientes.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="/sobre.jpeg"
                alt="CEO e Sede da empresa"
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>

          {/* Timeline */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-12 text-center">
              Nossa Trajetória
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl font-bold text-primary mb-2">
                    {milestone.year}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{milestone.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {milestone.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div> */}
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Princípios que guiam cada decisão e ação em nossa empresa
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Números */}
      {/* <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "200mil+", label: "Clientes Atendidos" },
              { number: "30+", label: "Anos de Experiência" },
              { number: "R$ 5bi+", label: "Em Créditos Administrados" },
              { number: "98%", label: "Satisfação dos Clientes" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      <Footer />
    </div>
  )
}

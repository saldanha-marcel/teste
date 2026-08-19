"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Shield, TrendingUp, Wallet, Clock } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Segurança Garantida",
    description:
      "Regulamentado pelo Banco Central, seu investimento está protegido e seguro.",
  },
  {
    icon: TrendingUp,
    title: "Versatilidade",
    description:
      "Uma ferramenta que viabiliza operações para diferentes objetivos e perfis de investidores, do mais conservador ao mais arrojado.",
  },
  {
    icon: Wallet,
    title: "Economia",
    description: "Pague apenas taxa administrativa. Sem altos juros.",
  },
  {
    icon: Clock,
    title: "Flexibilidade",
    description:
      "Escolha o prazo e valor do crédito que se adequam aos seus planos. Você no controle.",
  },
]

export function BenefitsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="beneficios" className="py-12 md:py-16 lg:py-20 px-4" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Por que escolher <span className="text-primary">consórcio?</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
            Uma forma inteligente de conquistar seus objetivos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group p-5 md:p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
              >
                <benefit.icon className="h-6 w-6 md:h-7 md:w-7 text-primary" />
              </motion.div>
              <h3 className="text-lg md:text-xl font-bold mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

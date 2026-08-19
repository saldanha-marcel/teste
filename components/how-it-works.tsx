"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Search, FileCheck, Trophy, Key } from "lucide-react"

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Escolha seu plano",
    description:
      "Escolha seu plano de consórcio e o valor do crédito que deseja.",
  },
  {
    icon: FileCheck,
    number: "02",
    title: "Faça sua adesão",
    description: "Preencha o cadastro e escolha a melhor forma de pagamento.",
  },
  {
    icon: Trophy,
    number: "03",
    title: "Seja contemplado",
    description:
      "Participe dos sorteios mensais ou faça lances para antecipar.",
  },
  {
    icon: Key,
    number: "04",
    title: "Receba seu crédito",
    description: "Use o crédito para adquirir o bem dos seus sonhos.",
  },
]

export function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="como-funciona"
      className="py-12 md:py-16 lg:py-20 px-4"
      ref={ref}
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Como <span className="text-primary">funciona?</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
            Simples, rápido e seguro. Veja como é fácil realizar seus objetivos
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="text-center space-y-3 md:space-y-4">
                <div className="relative inline-block">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto"
                  >
                    <step.icon className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    className="absolute -top-2 -right-2 w-7 h-7 md:w-8 md:h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs md:text-sm font-bold"
                  >
                    {step.number}
                  </motion.div>
                </div>
                <h3 className="text-lg md:text-xl font-bold">{step.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
                  className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-primary/20 origin-left"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

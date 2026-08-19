"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "O que é consórcio?",
    answer:
      "Consórcio é um sistema de autofinanciamento onde um grupo de pessoas se reúne para adquirir bens (imóveis, veículos, etc.) através de parcelas mensais. A cada mês, alguns participantes são contemplados por sorteio ou lance.",
  },
  {
    question: "Como funciona a contemplação?",
    answer:
      "A contemplação pode acontecer de duas formas: por sorteio mensal (todos os participantes em dia concorrem) ou por lance (você oferece um valor para antecipar sua contemplação, que pode ser com recursos próprios e/ou descontando do crédito da própria quota). Quando contemplado, você recebe o crédito para escolher o que fazer com ele.",
  },
  {
    question: "Posso usar o FGTS?",
    answer:
      "Sim! Para consórcios de imóveis, você pode utilizar seu FGTS para dar lances, pagar parcelas ou como parte do pagamento na aquisição do imóvel após ser contemplado.",
  },
  {
    question: "Consórcio tem juros?",
    answer:
      "Não! O consórcio não tem juros. Você paga a taxa de administração, que é muito menor que os juros de um financiamento tradicional. Por isso o consórcio é uma das formas mais econômicas de adquirir bens.",
  },
  {
    question: "Quanto tempo leva para ser contemplado?",
    answer:
      "Não há prazo garantido, pois depende dos sorteios mensais. Porém, você pode antecipar sua contemplação oferecendo lances e isso requer estratégia do consultor que lhe atender.",
  },
  {
    question: "Preciso ter entrada?",
    answer:
      "Não é obrigatório ter entrada. Você pode começar pagando apenas a primeira parcela mensal.",
  },
]

export function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="faq" className="py-12 md:py-16 lg:py-20 px-4" ref={ref}>
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground text-pretty px-4">
            Tire suas dúvidas sobre consórcio
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion
            type="single"
            collapsible
            className="space-y-3 md:space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={
                  isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                }
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border rounded-lg px-4 md:px-6 hover:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-4 md:py-5">
                    <span className="font-semibold text-sm md:text-base pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm md:text-base pb-4 md:pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}

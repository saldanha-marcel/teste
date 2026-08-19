"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import Link from "next/link"
import { siteContent } from "@/content/site-content"

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const scrollToSimulator = () => {
    const element = document.getElementById("simulador")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      className="py-12 md:py-16 lg:py-20 px-4 bg-gradient-to-br from-primary via-primary to-accent relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto space-y-5 md:space-y-6 lg:space-y-8"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground text-balance px-4"
          >
            Pronto para realizar seus objetivos?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base lg:text-lg text-primary-foreground/90 text-pretty px-4"
          >
            Faça uma simulação gratuita e descubra como o consórcio pode
            transformar seus planos em realidade
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-2 md:pt-4 px-4"
          >
            <Link
              target="_blank"
              aria-label="WhatsApp"
              href={`${siteContent.company.social.whatsapp}?text=Olá *${siteContent.company.nameComplete}*, gostaria de informações sobre consórcio.`}
            >
              <Button
                size="lg"
                variant="outline"
                className="text-sm md:text-base lg:text-lg px-6 md:px-8 h-12 md:h-14 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10"
              >
                <Phone className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Falar com Especialista
              </Button>
            </Link>
            <Button
              size="lg"
              variant="secondary"
              className="text-sm md:text-base lg:text-lg px-6 md:px-8 h-12 md:h-14"
              onClick={scrollToSimulator}
            >
              Simular Agora
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

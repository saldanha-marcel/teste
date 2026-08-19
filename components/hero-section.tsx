"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { SimulatorForm } from "@/components/simulator-form"

const backgroundImages = [
  {
    url: "imoveis.jpg",
    title: "Imóveis",
  },
  {
    url: "aposentadoria.jpg",
    title: "Aposentadoria",
  },
  {
    url: "automoveis.jpg",
    title: "Automóveis",
  },
  {
    url: "predio-comercial.jpg",
    title: "Prédio comercial",
  },
  {
    url: "caminhao.jpg",
    title: "Veículos Pesados",
  },
  {
    url: "aposentadoria2.jpg",
    title: "Aposentadoria",
  },
]

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="simulador"
      className="relative pt-20 md:pt-24 lg:pt-28 pb-8 md:pb-12 px-4 h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-black isolate" style={{ isolation: "isolate" }}>
        {backgroundImages.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImage ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{ pointerEvents: index === currentImage ? "auto" : "none" }}
          >
            <img
              src={`/background/${image.url}`}
              alt={image.title}
              className="w-full h-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              onError={(e) => {
                // Evita que a imagem suma silenciosamente caso o asset falhe ao carregar
                const target = e.currentTarget
                if (target.src.indexOf("/placeholder.svg") === -1) {
                  target.src = "/placeholder.svg"
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/70" />
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-2 rounded-full transition-all cursor-pointer duration-300 ${index === currentImage
              ? "w-8 bg-primary"
              : "w-2 bg-white/50 hover:bg-white"
              }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center max-h-[calc(100vh-8rem)] overflow-y-auto lg:overflow-visible">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-3 md:space-y-4 lg:space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30"
            >
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm md:text-base font-medium text-white">
                Realize seus objetivos com segurança
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance text-white"
            >
              Conquiste seu <span className="text-accent">patrimônio</span> com
              estratégias inteligentes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-sm md:text-base lg:text-lg text-white/90 leading-relaxed text-pretty"
            >
              Planeje seu futuro investindo com consórcios para aquisição
              patrimonial, planejamento financeiro e diversificação de
              investimentos. Com economia, flexibilidade e a segurança que você
              merece.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              className="flex flex-wrap gap-3 md:gap-4 pt-2 md:pt-4"
            >
              {[
                "Estratégia Personalizada",
                "Parcelas flexíveis",
                "100% seguro",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-4 h-4 md:w-5 md:h-5 bg-accent/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 md:w-3 md:h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-sm md:text-base font-medium text-white">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:pl-4"
          >
            <SimulatorForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
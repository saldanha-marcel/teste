"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users, Award, TrendingUp, Building } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "+50 mil",
    label: "Clientes Ativos",
  },
  {
    icon: Award,
    value: "+2.500",
    label: "Contemplações/Mês",
  },
  {
    icon: TrendingUp,
    value: "R$ 2 Bi",
    label: "Em Créditos",
  },
  {
    icon: Building,
    value: "+17 anos",
    label: "De Experiência",
  },
]

export function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      className="py-12 md:py-16 lg:py-20 px-4 bg-primary text-primary-foreground relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Números que inspiram confiança
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-2xl mx-auto text-pretty px-4">
            Somos referência no mercado de consórcios no Brasil
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center space-y-3 md:space-y-4"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-2xl flex items-center justify-center mx-auto"
              >
                <stat.icon className="h-7 w-7 md:h-8 md:w-8" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
              >
                {stat.value}
              </motion.div>
              <div className="text-sm md:text-base lg:text-lg opacity-90">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

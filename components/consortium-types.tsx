"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Building2,
  Car,
  Truck,
  Ship,
  ChartNoAxesCombined,
  Sun,
} from "lucide-react"

const types = [
  {
    icon: Building2,
    title: "Imóveis",
    description:
      "Realize a aquisição do imóvel próprio ou invista em imóveis para renda passiva.",
    features: [
      "Residencial",
      "Comercial",
      "Imóvel Rural",
      "Terreno",
      "Construção",
      "Terreno e Construção",
      "Reforma",
      "Quitação de Financiamento",
    ],
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    darkBgColor: "dark:bg-blue-950/30",
  },
  {
    icon: Car,
    title: "Veículos",
    description:
      "Conquiste seu carro novo ou seminovo com planejamento e economia.",
    features: ["Automóvel", "Moto", "Pesados"],
    color: "text-green-600",
    bgColor: "bg-green-50",
    darkBgColor: "dark:bg-green-950/30",
  },
  {
    icon: Ship,
    title: "Náutico",
    description: "Liberdade sobre a água com a economia do consórcio.",
    features: ["Barcos", "Jet Skis", "Lanchas"],
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    darkBgColor: "dark:bg-orange-950/30",
  },
  {
    icon: Truck,
    title: "Pesados",
    description: "Invista no seu negócio com caminhões e veículos comerciais.",
    features: [
      "Caminhões",
      "Implementos",
      "Linha amarela",
      "Máquinas agrícolas",
    ],
    color: "text-red-600",
    bgColor: "bg-red-50",
    darkBgColor: "dark:bg-red-950/30",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Investimento",
    description:
      "Invista em alavancagem e aumento patrimonial com crédito flexível.",
    features: [
      "Alavancagem e aumento patrimonial",
      "Diversificação de investimentos",
      "Solução de crédito",
      "Capital de giro",
    ],
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    darkBgColor: "dark:bg-purple-950/30",
  },
  {
    icon: Sun,
    title: "Energia Solar",
    description:
      "Economize na conta de luz investindo em energia limpa e renovável.",
    features: ["Placas solares", "Inversores", "Instalação"],
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    darkBgColor: "dark:bg-yellow-950/30",
  },
]

export function ConsortiumTypes() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="tipos"
      className="py-12 md:py-16 lg:py-20 px-4 bg-muted/30"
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
            Consórcio para{" "}
            <span className="text-primary">todos os objetivos</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
            Aquisições de imóveis e automóveis. Construção ou multiplicação
            patrimonial. Diversificação de investimento.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {types.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/30">
                <CardHeader className="pb-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`w-14 h-14 md:w-16 md:h-16 ${type.bgColor} ${type.darkBgColor} rounded-2xl flex items-center justify-center mb-3 md:mb-4`}
                  >
                    <type.icon
                      className={`h-7 w-7 md:h-8 md:w-8 ${type.color}`}
                    />
                  </motion.div>
                  <CardTitle className="text-lg md:text-xl">
                    {type.title}
                  </CardTitle>
                  <CardDescription className="text-sm md:text-base">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-5 md:mb-6">
                    {type.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={
                          isInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -20 }
                        }
                        transition={{
                          duration: 0.3,
                          delay: index * 0.1 + idx * 0.05,
                        }}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    onClick={() => scrollToSection("simulador")}
                    className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    Simular {type.title.split(" ")[2]}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Luis Fernando Dieter",
    role: "",
    content:
      "Indico a Atona Investimentos porque a equipe fez uma análise detalhada das minhas cotas de consórcio, apresentou soluções viáveis e entregou resultados concretos. Desde o início do trabalho, consegui contemplar quatro cartas, o que comprovou a eficiência, o profissionalismo e a atenção da equipe. Estou muito satisfeito com o atendimento e a condução de todo o processo.",
    rating: 5,
    image: "luis.png",
  },
  {
    name: "Marciano Strasburg",
    role: "",
    content:
      "Tenho muita tranquilidade em ter meus consórcios com à Atona, pois são muito competentes e sempre dispostos para tirarem as dúvidas que tenho.",
    rating: 5,
    image: "marciano.png",
  },
  {
    name: "Carmen Cavitioni",
    role: "",
    content:
      "Gostaria de deixar registrado meu agradecimento pelo excelente atendimento que recebi ao realizar meu consórcio com Atona. Fui muito bem orientada em todas as etapas, com clareza, paciência e profissionalismo. Por isso indico a Atona pois tenho confiança nos profissionais.",
    rating: 5,
    image: "carmen.png",
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="clientes"
      className="py-12 md:py-16 lg:py-20 px-4 bg-muted/30" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
            Histórias reais de{" "}
            <span className="text-primary">clientes Atona</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-4">
            Histórias reais de pessoas que realizaram seus sonhos
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/30">
                <CardContent className="pt-5 md:pt-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                    className="flex gap-1 mb-4"
                  >
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={
                          isInView
                            ? { scale: 1, rotate: 0 }
                            : { scale: 0, rotate: -180 }
                        }
                        transition={{
                          duration: 0.4,
                          delay: index * 0.15 + 0.3 + i * 0.05,
                        }}
                      >
                        <Star className="h-4 w-4 md:h-5 md:w-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </motion.div>
                  <p className="text-sm md:text-base text-muted-foreground mb-5 md:mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3 md:gap-4">
                    {testimonial.image &&
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={`/testimonials/${testimonial.image}`}
                        alt={testimonial.name}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                      />
                    }
                    <div>
                      <div className="font-bold text-sm md:text-base">
                        {testimonial.name}
                      </div>
                      <div className="text-xs md:text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

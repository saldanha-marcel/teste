"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { siteContent } from "@/content/site-content"
import Link from "next/link"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function ContatoClientPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      content: `${siteContent.company.phone}`,
      description: "Seg a Sex, 8h às 18h",
      link: `tel:${siteContent.company.phone2}`,
    },
    {
      icon: Mail,
      title: "E-mail",
      content: `${siteContent.company.email}`,
      description: "Respondemos em até 24h",
      link: `mailto:${siteContent.company.email}`,
    },
    {
      icon: MapPin,
      title: "Endereço",
      content: `${siteContent.company.address.street}, ${siteContent.company.address.number}`,
      description: `${siteContent.company.address.city}, ${siteContent.company.address.state} - CEP ${siteContent.company.address.zipCode}`,
      link: `${siteContent.company.linkMap}`,
    },
    {
      icon: Clock,
      title: "Horário",
      content: "Segunda a Sexta",
      description: "8h30 às 18h",
      link: null,
    },
  ]

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })


  useEffect(() => {
    const params = new URLSearchParams(window.location.search)

    const utmSource = params.get("utm_source") || "direct"
    const utmMedium = params.get("utm_medium") || "none"
    const utmCampaign = params.get("utm_campaign") || "none"

    localStorage.setItem(
      "lead_source",
      JSON.stringify({
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        page: "contact",
        timestamp: new Date().toISOString(),
      }),
    )
  }, [])

  const handleChange = (
    field: keyof typeof formData,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const leadSource = localStorage.getItem("lead_source")

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "contato",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          source: leadSource ? JSON.parse(leadSource) : null,
        }),
      })

      if (!response.ok) {
        throw new Error("Erro ao enviar contato")
      }

      setShowSuccess(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      alert("Erro ao enviar mensagem. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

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
              Entre em <span className="text-primary">Contato</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Nossa equipe está pronta para ajudar você a realizar seus
              objetivos através do consórcio
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {info.link ? (
                  <Link
                    href={info.link}
                    target={info.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      info.link.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block h-full p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      {
                        info.title == "Telefone"
                          ? <Image src="/icons/whatsapp.svg" width={24} height={24} alt="WhatsApp" />
                          : <info.icon className="h-6 w-6 text-primary" />
                      }
                    </div>
                    <h3 className="font-bold mb-1">{info.title}</h3>
                    <p className="text-sm font-medium mb-1">{info.content}</p>
                    <p className="text-xs text-muted-foreground">
                      {info.description}
                    </p>
                  </Link>
                ) : (
                  <div className="h-full p-6 rounded-xl border border-border bg-card">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      {
                        info.title == "Telefone"
                          ? <Image src="/icons/whatsapp.svg" width={24} height={24} alt="WhatsApp" />
                          : <info.icon className="h-6 w-6 text-primary" />
                      }
                    </div>
                    <h3 className="font-bold mb-1">{info.title}</h3>
                    <p className="text-sm font-medium mb-1">{info.content}</p>
                    <p className="text-xs text-muted-foreground">
                      {info.description}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Envie sua Mensagem
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Preencha o formulário abaixo e nossa equipe entrará em contato o
                mais breve possível.
              </p>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo *</Label>
                    <Input
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone *</Label>
                    <Input
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assunto">Assunto *</Label>
                  <Input
                    placeholder="Sobre o que você quer falar?"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem">Mensagem *</Label>
                  <Textarea
                    rows={6}
                    placeholder="Escreva sua mensagem aqui..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full md:w-auto"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-24"
            >
              <div className="rounded-2xl overflow-hidden border border-border shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d216.6578520837635!2d-51.099867383423835!3d-29.67553673200735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951943d720fb3d0f%3A0xf7f1f505cd5a9592!2sR.%20Jo%C3%A3o%20Edmundo%20Streb%2C%20589%20-%20Canudos%2C%20Novo%20Hamburgo%20-%20RS%2C%2093537-010!5e0!3m2!1spt-BR!2sbr!4v1778153577016!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da empresa"
                />
              </div>

              <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
                <h3 className="text-xl font-bold mb-4">Dúvidas Frequentes?</h3>
                <p className="text-muted-foreground mb-4">
                  Antes de entrar em contato, confira nossa seção de perguntas
                  frequentes. Talvez sua dúvida já esteja respondida lá!
                </p>
                <Button variant="outline" asChild>
                  <Link href="/#faq">Ver FAQ</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

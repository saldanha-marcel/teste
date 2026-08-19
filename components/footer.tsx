"use client"

import { siteContent } from "@/content/site-content"
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"
import Link from "next/link"
import { WhatsAppIcon } from "./whatsapp-icon"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-8 md:mb-12">
          <div className="space-y-4">
            <Link
              href={"/#simulador"}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="min-w-10 max-w-10 min-h-10 max-h-10">
                <img
                  src={"/logo.jpg"}
                  alt={"logo"}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
              <span className="font-bold text-xl">ATONA INVESTIMENTOS</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transformando planos em conquistas. Consórcio inteligente,
              estratégia de investimento.
            </p>
            <div className="flex gap-3">
              {siteContent.company.social.facebook && (
                <Link
                  target="_blank"
                  href={`${siteContent.company.social.facebook}`}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </Link>
              )}
              {siteContent.company.social.instagram && (
                <Link
                  target="_blank"
                  href={`${siteContent.company.social.instagram}`}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </Link>
              )}
              {siteContent.company.social.whatsapp && (
                <Link
                  target="_blank"
                  href={`${siteContent.company.social.whatsapp}?text=Olá *${siteContent.company.nameComplete}*, gostaria de informações sobre consórcio.`}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon size={20} color="currentColor" />
                </Link>
              )}
              {siteContent.company.social.linkedin && (
                <Link
                  target="_blank"
                  href={`${siteContent.company.social.linkedin}`}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
              )}
              {siteContent.company.social.youtube && (
                <Link
                  target="_blank"
                  href={`${siteContent.company.social.youtube}`}
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </Link>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-base md:text-lg">
              Institucional
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre"
                  className="hover:text-primary transition-colors"
                >
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link
                  href="/#clientes"
                  className="hover:text-primary transition-colors"
                >
                  Clientes
                </Link>
              </li>
              <li>
                <Link
                  href="/contato"
                  className="hover:text-primary transition-colors"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-base md:text-lg">Contato</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <Link
                  href={`tel:${siteContent.company.phone2}`}
                  className="hover:text-primary transition-colors"
                >
                  {siteContent.company.phone}
                </Link>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <Link
                  href={`mailto:${siteContent.company.email}`}
                  className="hover:text-primary transition-colors break-all"
                >
                  {siteContent.company.email}
                </Link>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <Link href={siteContent.company.linkMap} target="_blank">
                  {siteContent.company.address.street},{" "}
                  {siteContent.company.address.number} -{" "}
                  {siteContent.company.address.city},{" "}
                  {siteContent.company.address.state}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {siteContent.company.nameComplete}.
            Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
            <Link
              href="/privacidade"
              className="hover:text-primary transition-colors"
            >
              Política de Privacidade
            </Link>
            <Link
              href="/termos"
              className="hover:text-primary transition-colors"
            >
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

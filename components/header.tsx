"use client"

import { Button } from "@/components/ui/button"
import { Calculator, Menu, X, Instagram } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSectionVisible } from "@/hooks/use-section-visible"
import { siteContent } from "@/content/site-content"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isSimuladorVisible =
    pathname === "/" ? useSectionVisible("simulador", "-50%") : false

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const navItems = [
    { label: "Início", href: "/" },
    { label: "Sobre nós", href: "/sobre" },
    { label: "Contempladas", href: "/contempladas" },
    { label: "Clientes", href: "/#clientes" },
    { label: "Contato", href: "/contato" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20 text-white">
          {/* LOGO */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Link
              href="/#simulador"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="max-w-12 max-h-12 cursor-pointer">
                <img
                  src={"/logo.jpg"}
                  alt={"logo"}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>

              <span className="font-bold text-lg md:text-xl">
                ATONA INVESTIMENTOS
              </span>
            </Link>
          </motion.div>

          {/* MENU DESKTOP */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium hover:text-primary transition-colors ${pathname === item.href ? "text-accent" : ""
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA DINÂMICO */}
          <AnimatePresence mode="wait">
            {isSimuladorVisible ? (
              <motion.div
                key="instagram-button"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="hidden lg:flex items-center"
              >
                <Link
                  href={siteContent.company.social.instagram}
                  target="_blank"
                  className="bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 hover:opacity-90 text-white p-2 rounded-md transition"
                >
                  <Instagram className="size-6" />
                </Link>
              </motion.div>
            ) : (
              <motion.div
                key="simular-button"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="hidden lg:flex items-center"
              >
                <Button
                  size="lg"
                  onClick={() => {
                    if (pathname === "/") {
                      document
                        .getElementById("simulador")
                        ?.scrollIntoView({ behavior: "smooth" })
                    } else {
                      window.location.href = "/#simulador"
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Calculator />
                    <span>SIMULAR CONSÓRCIO</span>
                  </div>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MENU MOBILE BUTTON */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-border bg-background overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium text-left py-2 hover:text-primary transition-colors ${pathname === item.href ? "text-primary" : ""
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              <Button
                size="lg"
                className="w-full mt-2"
                onClick={() => {
                  setMobileMenuOpen(false)
                  if (pathname === "/") {
                    scrollToSection("simulador")
                  } else {
                    window.location.href = "/#simulador"
                  }
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <Calculator />
                  <span>SIMULAR CONSÓRCIO</span>
                </div>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
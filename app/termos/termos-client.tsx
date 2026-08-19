"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"

export function TermosClientPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <article className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Termos de Uso
            </h1>
            <p className="text-muted-foreground mb-12">
              Última atualização: 15 de janeiro de 2025
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">
                  1. Aceitação dos Termos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ao acessar e usar este site, você aceita e concorda em ficar
                  vinculado aos termos e condições deste Acordo. Se você não
                  concordar com qualquer parte destes termos, não deverá usar
                  nosso site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Uso do Site</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Este site é fornecido para fins informativos e de simulação de
                  consórcios. Você concorda em usar o site apenas para fins
                  legais e de maneira que não infrinja os direitos de terceiros.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>
                    Não usar o site para qualquer propósito ilegal ou não
                    autorizado
                  </li>
                  <li>
                    Não tentar obter acesso não autorizado a qualquer parte do
                    site
                  </li>
                  <li>
                    Não transmitir vírus, malware ou qualquer código malicioso
                  </li>
                  <li>
                    Não coletar informações de outros usuários sem consentimento
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">
                  3. Simulações e Informações
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  As simulações fornecidas neste site são apenas estimativas e
                  podem não refletir os valores finais reais. Os valores e
                  condições finais serão definidos no momento da contratação
                  formal do consórcio, conforme regulamentação do Banco Central
                  do Brasil.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">
                  4. Propriedade Intelectual
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Todo o conteúdo deste site, incluindo textos, gráficos, logos,
                  imagens e software, é propriedade da Consórcio ou de seus
                  fornecedores de conteúdo e está protegido por leis de direitos
                  autorais brasileiras e internacionais.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">
                  5. Limitação de Responsabilidade
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  A Consórcio não será responsável por quaisquer danos diretos,
                  indiretos, incidentais, consequenciais ou punitivos
                  decorrentes do uso ou incapacidade de usar este site, mesmo
                  que tenhamos sido aconselhados sobre a possibilidade de tais
                  danos.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">
                  6. Links para Sites de Terceiros
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nosso site pode conter links para sites de terceiros. Não
                  temos controle sobre o conteúdo e práticas desses sites e não
                  podemos aceitar responsabilidade por suas respectivas
                  políticas de privacidade.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">
                  7. Modificações dos Termos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Reservamo-nos o direito de modificar estes termos a qualquer
                  momento. As alterações entrarão em vigor imediatamente após a
                  publicação no site. Seu uso continuado do site após tais
                  alterações constitui sua aceitação dos novos termos.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Lei Aplicável</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Estes termos serão regidos e interpretados de acordo com as
                  leis do Brasil. Qualquer disputa relacionada a estes termos
                  será submetida à jurisdição exclusiva dos tribunais
                  brasileiros.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. Contato</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Se você tiver alguma dúvida sobre estes Termos de Uso, entre
                  em contato conosco através do email contato@consorcio.com.br
                  ou pelo telefone 0800 123 4567.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

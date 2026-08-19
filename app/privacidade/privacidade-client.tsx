"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"
import { siteContent } from "@/content/site-content"

export function PrivacidadeClient() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <article className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Política de Privacidade</h1>
            <p className="text-muted-foreground mb-12">
              Última atualização: 15 de janeiro de 2025 | Em conformidade com a LGPD (Lei 13.709/2018)
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. Introdução</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A Consórcio está comprometida em proteger sua privacidade e seus dados pessoais. Esta Política de
                  Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais em
                  conformidade com a Lei Geral de Proteção de Dados (LGPD).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Dados Coletados</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">Coletamos os seguintes tipos de dados:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>
                    <strong>Dados de Identificação:</strong> Nome completo, CPF, RG, data de nascimento
                  </li>
                  <li>
                    <strong>Dados de Contato:</strong> Email, telefone, endereço residencial
                  </li>
                  <li>
                    <strong>Dados Financeiros:</strong> Renda, informações bancárias (quando aplicável)
                  </li>
                  <li>
                    <strong>Dados de Navegação:</strong> Endereço IP, cookies, páginas visitadas, origem do acesso (UTM)
                  </li>
                  <li>
                    <strong>Dados de Simulação:</strong> Tipo de consórcio, valor desejado, prazo preferido
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. Finalidade do Tratamento</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Utilizamos seus dados pessoais para as seguintes finalidades:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Processar simulações e propostas de consórcio</li>
                  <li>Entrar em contato para apresentar ofertas e esclarecer dúvidas</li>
                  <li>Cumprir obrigações legais e regulatórias</li>
                  <li>Melhorar nossos serviços e experiência do usuário</li>
                  <li>Enviar comunicações de marketing (com seu consentimento)</li>
                  <li>Prevenir fraudes e garantir a segurança</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. Base Legal</h2>
                <p className="text-muted-foreground leading-relaxed">
                  O tratamento de seus dados pessoais é realizado com base nas seguintes hipóteses legais previstas na
                  LGPD: consentimento do titular, execução de contrato, cumprimento de obrigação legal, exercício
                  regular de direitos, e legítimo interesse.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. Compartilhamento de Dados</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">Seus dados podem ser compartilhados com:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Administradoras de consórcio parceiras</li>
                  <li>Prestadores de serviços (tecnologia, marketing, análise de crédito)</li>
                  <li>Autoridades governamentais quando exigido por lei</li>
                  <li>Empresas do mesmo grupo econômico</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Todos os parceiros são obrigados a manter a confidencialidade e segurança de seus dados.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. Armazenamento e Segurança</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Seus dados são armazenados em servidores seguros, protegidos por medidas técnicas e administrativas
                  adequadas, incluindo criptografia, controle de acesso e monitoramento constante. Mantemos seus dados
                  apenas pelo tempo necessário para cumprir as finalidades descritas ou conforme exigido por lei.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. Seus Direitos</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  De acordo com a LGPD, você tem os seguintes direitos:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Confirmar a existência de tratamento de dados</li>
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
                  <li>Solicitar a anonimização, bloqueio ou eliminação de dados</li>
                  <li>Revogar o consentimento</li>
                  <li>Solicitar a portabilidade dos dados</li>
                  <li>Obter informações sobre compartilhamento de dados</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Utilizamos cookies e tecnologias similares para melhorar sua experiência, analisar o tráfego do site e
                  personalizar conteúdo. Você pode gerenciar suas preferências de cookies através das configurações do
                  seu navegador.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. Alterações na Política</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos sobre alterações
                  significativas através do site ou por email. Recomendamos que você revise esta política regularmente.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. Contato e Encarregado de Dados (DPO)</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato com nosso
                  Encarregado de Proteção de Dados:
                </p>
                <div className="mt-4 p-4 rounded-lg bg-muted">
                  <p className="text-muted-foreground">
                    <strong>Email:</strong> {siteContent.company.email}
                    <br />
                    <strong>Telefone:</strong> {siteContent.company.phone}
                    <br />
                    <strong>Endereço:</strong> {siteContent.company.address.street}, {siteContent.company.address.number} - {siteContent.company.address.city}, {siteContent.company.address.state}
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

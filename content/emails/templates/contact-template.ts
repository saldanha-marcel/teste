export interface ContactEmailDTO {
  nome: string
  email: string
  telefone: string
  assunto: string
  mensagem: string
}

export function ContactTemplate(data: ContactEmailDTO) {
  return `
  <!DOCTYPE html>
  <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <title>Novo Contato - Atona</title>
    </head>
    <body style="margin:0; padding:0; background:#f5f5f5; font-family:Arial, Helvetica, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:24px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; overflow:hidden;">
              
              <!-- Header -->
              <tr>
                <td style="background:#111827; padding:24px; text-align:center;">
                  <h1 style="color:#ffffff; margin:0;">Atona Investimentos</h1>
                  <p style="color:#d1d5db; margin-top:6px; font-size:14px;">
                    Novo contato recebido pelo site
                  </p>
                </td>
              </tr>

              <!-- Conteúdo -->
              <tr>
                <td style="padding:24px;">
                  <p style="font-size:15px; color:#111827;">
                    Um visitante entrou em contato através do formulário do site.
                  </p>

                  <h3 style="margin-top:24px;">📩 Detalhes do Contato</h3>
                  <table width="100%" style="margin-top:12px;">
                    <tr><td><strong>Assunto:</strong> ${data.assunto}</td></tr>
                  </table>

                  <h3 style="margin-top:24px;">💬 Mensagem</h3>
                  <div style="margin-top:12px; padding:16px; background:#f9fafb; border-radius:6px; font-size:14px; color:#111827;">
                    ${data.mensagem.replace(/\n/g, '<br />')}
                  </div>

                  <h3 style="margin-top:24px;">👤 Dados do Contato</h3>
                  <table width="100%" style="margin-top:12px;">
                    <tr><td><strong>Nome:</strong> ${data.nome}</td></tr>
                    <tr><td><strong>E-mail:</strong> ${data.email}</td></tr>
                    <tr><td><strong>Telefone:</strong> ${data.telefone}</td></tr>
                  </table>

                  <p style="margin-top:24px; font-size:13px; color:#374151;">
                    Responda este contato o quanto antes para garantir um bom atendimento.
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background:#f9fafb; padding:16px; text-align:center;">
                  <p style="font-size:12px; color:#6b7280; margin:0;">
                    © ${new Date().getFullYear()} Atona • Enviado via formulário de contato
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `
}

import { Resend } from 'resend'
import { ContactTemplate } from '@/content/emails/templates/contact-template'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs' // 🔥 obrigatório p/ Resend

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
      name,
      email,
      phone,
      subject,
      message,
    } = body

    // ✅ Validação específica do contato
    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'Dados obrigatórios do contato não informados' },
        { status: 400 }
      )
    }

    const emailHtml = ContactTemplate({
      nome: name,
      email,
      telefone: phone,
      assunto: subject,
      mensagem: message,
    })

    if (!resend) {
      console.warn('RESEND_API_KEY não configurada. E-mail de contato não enviado.')
      return NextResponse.json({ success: true })
    }

    const response = await resend.emails.send({
      from: 'Atona <onboarding@resend.dev>',
      to: ['armando2019ti@gmail.com'],
      subject: `📩 Novo contato - ${subject}`,
      html: emailHtml,
    })

    if (response.error) {
      console.error('Erro Resend:', response.error)
      return NextResponse.json({ error: response.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

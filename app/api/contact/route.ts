import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export const runtime = "nodejs"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LEN = { name: 120, email: 200, company: 160, message: 5000 }

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : ""

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Requisição inválida" }, { status: 400 })
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true })
  }

  const name = clean(body.name, MAX_LEN.name)
  const email = clean(body.email, MAX_LEN.email)
  const company = clean(body.company, MAX_LEN.company)
  const message = typeof body.message === "string" ? body.message.trim().slice(0, MAX_LEN.message) : ""

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Nome, e-mail e mensagem são obrigatórios" }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "E-mail inválido" }, { status: 400 })
  }

  const text = [
    "Nova mensagem de contato - Gear Sec",
    "",
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Empresa: ${company || "Não informada"}`,
    "",
    "Mensagem:",
    message,
  ].join("\n")
  const subject = `Novo contato pelo site - ${name}`

  const smtpUser = process.env.ZOHO_SMTP_USER
  const smtpPass = process.env.ZOHO_SMTP_PASS
  const resendKey = process.env.RESEND_API_KEY
  const resendFrom = process.env.RESEND_FROM
  const to = process.env.CONTACT_EMAIL || smtpUser
  const replyTo = `"${name.replace(/"/g, "")}" <${email}>`

  if (to && smtpUser && smtpPass) {
    const port = Number(process.env.ZOHO_SMTP_PORT || 465)
    const transporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || "smtppro.zoho.com",
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
    })
    try {
      await transporter.sendMail({ from: `"Site Gear Sec" <${smtpUser}>`, to, replyTo, subject, text })
      return NextResponse.json({ success: true, message: "Mensagem enviada com sucesso!" })
    } catch (error) {
      console.error("Contact form SMTP error:", error)
      if (!(resendKey && resendFrom)) {
        return NextResponse.json({ error: "Erro ao enviar e-mail. Tente novamente mais tarde." }, { status: 500 })
      }
    }
  }

  if (to && resendKey && resendFrom) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: resendFrom, to: [to], reply_to: email, subject, text }),
    })
    if (res.ok) {
      return NextResponse.json({ success: true, message: "Mensagem enviada com sucesso!" })
    }
    console.error("Contact form Resend error:", res.status, await res.text())
    return NextResponse.json({ error: "Erro ao enviar e-mail. Tente novamente mais tarde." }, { status: 500 })
  }

  console.error("Contact form: nenhum envio configurado (ZOHO_SMTP_* ou RESEND_API_KEY + RESEND_FROM + CONTACT_EMAIL)")
  return NextResponse.json(
    { error: "Formulário temporariamente indisponível. Escreva para gearsec@gearsec.com.br." },
    { status: 503 },
  )
}

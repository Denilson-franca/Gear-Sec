"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Send, Mail, Linkedin } from "lucide-react"
import { useLanguage } from "./language-provider"

const WEB3FORMS_ACCESS_KEY = "2d4d8015-5351-4353-a51d-45bff373aae4"

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    if (((formData.get("website") as string) || "").trim() !== "") {
      form.reset()
      setIsSubmitting(false)
      return
    }

    const name = ((formData.get("name") as string) || "").trim()
    const email = ((formData.get("email") as string) || "").trim()
    const company = ((formData.get("company") as string) || "").trim()
    const message = ((formData.get("message") as string) || "").trim()

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 20000)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Novo contato pelo site - ${name}`,
          from_name: "Site Gear Sec",
          replyto: email,
          Nome: name,
          "E-mail": email,
          Empresa: company || "Não informada",
          Mensagem: message,
        }),
        signal: controller.signal,
      })

      const result = await response.json().catch(() => ({}))

      if (response.ok && result.success === true) {
        alert(t.contact.alerts.success)
        form.reset()
      } else {
        alert(t.contact.alerts.error)
      }
    } catch {
      alert(t.contact.alerts.connectionError)
    } finally {
      clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  return (
    <section
      ref={ref}
      id="contato"
      className="relative px-4 py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-[2rem] md:text-[3rem] font-light leading-[1.1] tracking-[-0.02em] text-white mb-5">
            Contato
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos proteger sua empresa
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-light text-white mb-4">
                Fale Conosco
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Nossa equipe está pronta para atender suas necessidades de segurança cibernética. 
                Entre em contato e agende uma avaliação gratuita.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "E-mail", value: "gearsec@gearsec.com.br", href: "mailto:gearsec@gearsec.com.br" },
                { icon: Linkedin, label: "Fundador", value: "Denilson França - Fundador · Security Program Coordinator | Vulnerability Management & Pentest Governance", href: "https://www.linkedin.com/in/denilson-fran%C3%A7a-7a959b191/" },
              ].map((item, index) => {
                const content = (
                  <>
                    <div className="w-10 h-10 rounded-lg bg-[#ff1a5c]/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-[#ff1a5c]" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</div>
                      <div className="text-white">{item.value}</div>
                    </div>
                  </>
                )
                
                return item.href ? (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#ff1a5c]/30 hover:bg-[#1a1a1a]/80 transition-colors duration-300 cursor-pointer"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#ff1a5c]/30 transition-colors duration-300"
                  >
                    {content}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-white/10 bg-[#0e0a0c]/80 p-6 backdrop-blur md:p-8">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/55 mb-2">Nome</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[#ff1a5c] focus:ring-1 focus:ring-[#ff1a5c] focus:outline-none transition-colors duration-300"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-white/55 mb-2">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[#ff1a5c] focus:ring-1 focus:ring-[#ff1a5c] focus:outline-none transition-colors duration-300"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm text-white/55 mb-2">Empresa</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[#ff1a5c] focus:ring-1 focus:ring-[#ff1a5c] focus:outline-none transition-colors duration-300"
                  placeholder="Nome da sua empresa"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-white/55 mb-2">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:border-[#ff1a5c] focus:ring-1 focus:ring-[#ff1a5c] focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 px-6 bg-[#ff1a5c] text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-[#e01550] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_10px_30px_-10px_rgba(255,26,92,0.8)]"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Mensagem
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

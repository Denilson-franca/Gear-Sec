"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 80])

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden px-6 md:px-12 lg:px-20"
    >
      <motion.div style={{ opacity, y }} className="relative z-10 w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-3 rounded-full border border-[#ff1a5c]/30 bg-[#ff1a5c]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff4d7f]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff1a5c] animate-pulse" />
          <span>Gear Sec – Segurança Cibernética</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="font-display mt-8 text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight text-white"
        >
          Gear up your
          <br />
          <span className="bg-gradient-to-r from-[#ff1a5c] to-[#ff7a9e] bg-clip-text text-transparent">
            defenses.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-gray-300"
        >
          Pentest, gestão de vulnerabilidades e consultoria em segurança da informação para proteger a infraestrutura crítica da sua empresa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <button
            onClick={() => scrollTo("#contato")}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#ff1a5c] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#e01550] hover:shadow-[0_8px_30px_rgba(255,26,92,0.35)]"
          >
            <span>Fale Conosco</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollTo("#servicos")}
            className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#ff1a5c]/60 hover:bg-[#ff1a5c]/10"
          >
            <span>Nossos Serviços</span>
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollTo("#especialidades")}
        aria-label="Rolar para baixo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/25 pt-2">
          <div className="h-3 w-1.5 rounded-full bg-[#ff1a5c]" />
        </div>
      </motion.button>
    </section>
  )
}

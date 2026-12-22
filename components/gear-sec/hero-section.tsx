"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { scrollToId } from "./ui"

const ease = [0.22, 1, 0.36, 1] as const

export function HeroSection() {
  const lines = [s.hero.l1, s.hero.l2, s.hero.l3]

  return (
    <section id="inicio" className="relative px-4 pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-6xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="font-tech inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/70 backdrop-blur sm:text-[12px] sm:tracking-[0.2em]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff1a5c] opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#ff1a5c]" />
          </span>
          {s.hero.eyebrow}
        </motion.span>

        <h1 className="mt-8 font-display text-[2.35rem] font-light leading-[1.08] tracking-[-0.025em] sm:text-[3.2rem] md:text-[3.6rem] lg:text-[4rem]">
          {lines.map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.14, ease }}
              className={`block ${i === 0 ? "text-white" : "gs-grad-text"}`}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
        >
          {s.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            onClick={() => scrollToId("contato")}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#ff1a5c] px-6 py-3 text-[15px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(255,26,92,0.8)] transition-all hover:bg-[#ff3a72]"
          >
            {s.hero.primary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => scrollToId("treinamentos")}
            className="rounded-lg border border-white/15 px-6 py-3 text-[15px] text-white/85 transition-colors hover:border-white/40 hover:text-white"
          >
            {s.hero.secondary}
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-y-8 md:mt-24 md:grid-cols-4"
      >
        {s.hero.pillars.map((p, i) => (
          <div
            key={p.k}
            className={`px-4 text-center ${i > 0 ? "md:border-l md:border-white/10" : ""} ${i % 2 === 1 ? "border-l border-white/10 md:border-l" : ""}`}
          >
            <div className="font-display text-[1.6rem] font-light tracking-tight text-white md:text-[1.9rem]">{p.k}</div>
            <div className="mt-1 text-[13px] text-white/50">{p.v}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-tech inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#ff7aa0]">
      <span className="h-px w-6 bg-[#ff1a5c]" />
      {children}
    </span>
  )
}

export function SectionHeading({
  label,
  title,
  sub,
  align = "center",
}: {
  label: string
  title: string
  sub?: string
  align?: "center" | "left"
}) {
  const center = align === "center"
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-4 font-display text-[2rem] font-light leading-[1.1] tracking-[-0.02em] text-white md:text-[3rem]">
        {title}
      </h2>
      {sub ? <p className="mt-5 text-base leading-relaxed text-white/60 md:text-lg">{sub}</p> : null}
    </Reveal>
  )
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

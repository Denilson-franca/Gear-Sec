"use client"

import { ArrowRight, Heart, Linkedin, Mail } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { Eyebrow, Reveal, scrollToId } from "./ui"

export function ImpactSection() {
  return (
    <section className="relative px-4 py-16">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:grid-cols-[auto_1fr] md:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#ff1a5c]/15 ring-1 ring-[#ff1a5c]/30">
          <Heart className="h-6 w-6 text-[#ff7aa0]" />
        </div>
        <div>
          <Eyebrow>{s.impact.label}</Eyebrow>
          <h3 className="mt-3 font-display text-[1.6rem] font-light text-white md:text-[2rem]">{s.impact.title}</h3>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/55">{s.impact.text}</p>
        </div>
      </Reveal>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="relative px-3 py-10 md:px-6">
      <Reveal className="gs-noise relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(70%_140%_at_100%_0%,#ff4f80_0%,#9c0f37_40%,#2a0711_75%,#12060a_100%)] px-6 py-16 md:px-16 md:py-20">
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-[2rem] font-light leading-[1.1] tracking-[-0.02em] text-white md:text-[2.8rem]">
              {s.cta.title}
            </h2>
            <p className="mt-4 text-[16px] text-white/75">{s.cta.sub}</p>
          </div>
          <button
            onClick={() => scrollToId("contato")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-[15px] font-medium text-black transition-colors hover:bg-white/90"
          >
            {s.cta.btn}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}

const serviceLinks = [s.services.items[0].t, s.services.items[1].t, s.services.items[2].t, s.services.items[3].t]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070405]/80 px-4 pb-10 pt-16 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path d="M16 2 L28 6.5 V15 C28 22.5 22.8 27.6 16 30 C9.2 27.6 4 22.5 4 15 V6.5 Z" fill="#14060a" stroke="#ff1a5c" strokeWidth="1.6" />
        <path d="M20.5 12.2 A5.6 5.6 0 1 0 21 18 H16.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
            <span className="font-display text-[19px] font-semibold text-white">
              Gear<span className="text-[#ff1a5c]">Sec</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[14px] text-white/45">{s.footer.tagline}</p>
        </div>
        <div>
          <div className="font-tech text-[12px] font-semibold uppercase tracking-[0.18em] text-white/35">{s.footer.services}</div>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map((t) => (
              <li key={t}>
                <button onClick={() => scrollToId("servicos")} className="text-[14px] text-white/60 hover:text-white">
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-tech text-[12px] font-semibold uppercase tracking-[0.18em] text-white/35">{s.footer.company}</div>
          <ul className="mt-4 space-y-2.5">
            {[
              { id: "treinamentos", t: s.nav.training },
              { id: "certificacoes", t: s.nav.certs },
              { id: "abordagem", t: s.nav.approach },
              { id: "equipe", t: s.nav.team },
            ].map((l) => (
              <li key={l.id}>
                <button onClick={() => scrollToId(l.id)} className="text-[14px] text-white/60 hover:text-white">
                  {l.t}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-tech text-[12px] font-semibold uppercase tracking-[0.18em] text-white/35">{s.footer.contact}</div>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li>
              <a href="mailto:gearsec@gearsec.com.br" className="inline-flex items-center gap-2 text-white/60 hover:text-white">
                <Mail className="h-4 w-4" />
                gearsec@gearsec.com.br
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/denilson-fran%C3%A7a-7a959b191/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/60 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col justify-between gap-3 border-t border-white/5 pt-6 text-[12px] text-white/35 md:flex-row">
        <span>{s.footer.rights}</span>
        <span>gearsec.com.br</span>
      </div>
    </footer>
  )
}

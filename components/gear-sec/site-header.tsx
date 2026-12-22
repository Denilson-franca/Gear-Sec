"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { languages } from "@/lib/i18n"
import { s } from "@/lib/i18n-site"
import { useLanguage } from "./language-provider"
import { scrollToId } from "./ui"

const links = [
  { id: "servicos", label: s.nav.services },
  { id: "treinamentos", label: s.nav.training },
  { id: "certificacoes", label: s.nav.certs },
  { id: "abordagem", label: s.nav.approach },
  { id: "equipe", label: s.nav.team },
  { id: "contato", label: s.nav.contact },
]

function Logo() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="flex items-center gap-2.5"
      aria-label="Gear Sec"
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path d="M16 2 L28 6.5 V15 C28 22.5 22.8 27.6 16 30 C9.2 27.6 4 22.5 4 15 V6.5 Z" fill="#14060a" stroke="#ff1a5c" strokeWidth="1.6" />
        <path d="M20.5 12.2 A5.6 5.6 0 1 0 21 18 H16.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[19px] font-semibold tracking-[-0.01em] text-white">
        Gear<span className="text-[#ff1a5c]">Sec</span>
      </span>
    </button>
  )
}

function Languages() {
  const { language, setLanguage } = useLanguage()
  return (
    <div className="flex items-center gap-1 rounded-full border border-white/10 p-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          aria-pressed={language === lang.code}
          title={lang.label}
          className={`font-tech rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
            language === lang.code ? "bg-white text-black" : "text-white/55 hover:text-white"
          }`}
        >
          {lang.code}
        </button>
      ))}
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all duration-500 md:px-6 ${
          scrolled
            ? "border-white/10 bg-[#0b0507]/75 shadow-[0_10px_40px_-20px_rgba(255,26,92,0.45)] backdrop-blur-xl"
            : "border-white/[0.06] bg-white/[0.02] backdrop-blur-md"
        }`}
      >
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-[14px] text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Languages />
          <button
            onClick={() => go("contato")}
            className="rounded-lg border border-[#ff1a5c]/70 px-4 py-2 text-[14px] text-white transition-colors hover:bg-[#ff1a5c]"
          >
            {s.nav.cta}
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
          aria-label={open ? s.nav.close : s.nav.open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-[#0b0507]/95 p-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="border-b border-white/5 py-3 text-left text-[15px] text-white/80 last:border-0"
              >
                {l.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <Languages />
            <button
              onClick={() => go("contato")}
              className="rounded-lg bg-[#ff1a5c] px-4 py-2 text-[14px] font-medium text-white"
            >
              {s.nav.cta}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}

"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading } from "./ui"

const G = "url(#svc-g)"

const art: Record<number, ReactNode> = {
  0: (
    <g fill="none" stroke={G} strokeWidth="2">
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="44" strokeOpacity="0.7" />
      <circle cx="100" cy="100" r="16" />
      <path d="M100 10v40M100 150v40M10 100h40M150 100h40" />
      <circle cx="122" cy="82" r="4" fill="#ff1a5c" stroke="none" />
    </g>
  ),
  1: (
    <g fill="none" stroke={G} strokeWidth="2">
      <path d="M100 100 L100 28" strokeOpacity="0.9" />
      <path d="M100 100 A72 72 0 0 1 162 64" strokeWidth="10" strokeOpacity="0.25" />
      <circle cx="100" cy="100" r="72" />
      <circle cx="100" cy="100" r="48" strokeOpacity="0.6" />
      <circle cx="100" cy="100" r="24" strokeOpacity="0.4" />
      <circle cx="140" cy="70" r="5" fill="#ff1a5c" stroke="none" />
      <circle cx="70" cy="128" r="4" fill="#ffb3c7" stroke="none" />
    </g>
  ),
  2: (
    <g fill="none" stroke={G} strokeWidth="2">
      <rect x="30" y="40" width="140" height="92" rx="8" />
      <path d="M100 132v26M70 158h60" />
      <path d="M52 70h50M52 88h80M52 106h36" strokeOpacity="0.6" />
      <path d="M140 64 l12 0 -4 8z" fill="#ff1a5c" stroke="none" />
    </g>
  ),
  3: (
    <g fill="none" stroke={G} strokeWidth="2">
      <path d="M58 28h62l26 26v118H58z" />
      <path d="M120 28v26h26" />
      <rect x="82" y="104" width="40" height="32" rx="4" />
      <path d="M90 104v-10a12 12 0 0 1 24 0v10" />
      <path d="M72 66h40M72 80h56" strokeOpacity="0.5" />
    </g>
  ),
  4: (
    <g fill="none" stroke={G} strokeWidth="2">
      <path d="M30 60h140M30 92h140M30 124h140M30 156h140" strokeOpacity="0.5" />
      <path d="M70 60v32M130 60v32M50 92v32M110 92v32M160 92v32M70 124v32M130 124v32" strokeOpacity="0.5" />
      <path d="M100 36 L140 50 V84 C140 110 122 126 100 136 C78 126 60 110 60 84 V50 Z" fill="#14060a" />
      <path d="M84 86 l11 11 22 -24" stroke="#ff1a5c" strokeWidth="3" />
    </g>
  ),
  5: (
    <g fill="none" stroke={G} strokeWidth="2">
      <rect x="28" y="52" width="144" height="96" rx="8" />
      <path d="M30 56 L100 108 L170 56" />
      <circle cx="152" cy="140" r="22" fill="#14060a" />
      <path d="M142 140 l7 7 13 -14" stroke="#ff1a5c" strokeWidth="3" />
    </g>
  ),
}

const hrefs: Record<number, string> = {
  1: "/servicos/auditoria",
  4: "/servicos/firewall",
}

export function ServicesSection() {
  return (
    <section id="servicos" className="relative px-4 py-24 md:py-32">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="svc-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffd1dd" />
            <stop offset="100%" stopColor="#ff1a5c" />
          </linearGradient>
        </defs>
      </svg>
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={s.services.label} title={s.services.title} sub={s.services.sub} />

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {s.services.items.map((item, i) => {
            const wide = i === 0 || i === 3 || i === 4
            const href = hrefs[i] ?? "/#contato"
            return (
              <Reveal key={item.t} delay={(i % 3) * 0.08} className={wide ? "md:col-span-2" : ""}>
                <div className="gs-card-red gs-noise group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl border border-white/10 p-7 transition-colors hover:border-[#ff1a5c]/50">
                  <div className="font-tech text-[12px] font-semibold tracking-[0.2em] text-white/40">0{i + 1}</div>
                  <h3 className="mt-3 max-w-[16ch] font-display text-[1.65rem] font-light leading-[1.15] tracking-[-0.01em] text-white">
                    {item.t}
                  </h3>
                  <p className={`relative z-10 mt-3 text-[14px] leading-relaxed text-white/65 ${wide ? "max-w-md" : "max-w-[34ch]"}`}>
                    {item.d}
                  </p>
                  <Link
                    href={href}
                    className="relative z-10 mt-auto inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-[13px] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    {s.services.more}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <svg
                    viewBox="0 0 200 200"
                    className={`pointer-events-none absolute transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-3 ${wide ? "-bottom-6 -right-4 h-48 w-48 opacity-80 md:h-60 md:w-60" : "-bottom-12 -right-12 h-44 w-44 opacity-40"}`}
                    aria-hidden="true"
                  >
                    {art[i]}
                  </svg>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

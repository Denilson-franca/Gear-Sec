"use client"

import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading } from "./ui"

function ArtStreaks() {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="w1" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#ff1a5c" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0b0507" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill="#0b0507" />
      <rect width="400" height="220" fill="url(#w1)" />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = -60 + i * 20
        return (
          <line
            key={i}
            x1={200}
            y1={70}
            x2={x}
            y2={230}
            stroke={i % 4 === 0 ? "#ffd1dd" : "#ff1a5c"}
            strokeOpacity={0.15 + (i % 5) * 0.08}
            strokeWidth={i % 6 === 0 ? 1.6 : 0.7}
          />
        )
      })}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 97) % 400} cy={110 + ((i * 53) % 110)} r={(i % 3) * 0.7 + 0.6} fill="#ffb3c7" opacity={0.5} />
      ))}
    </svg>
  )
}

function ArtReport() {
  const bars = [38, 64, 52, 90, 72, 110, 84, 128]
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="220" fill="#0b0507" />
      <rect x="40" y="30" width="320" height="170" rx="10" fill="#140a0e" stroke="#ff1a5c" strokeOpacity="0.25" />
      {bars.map((h, i) => (
        <rect key={i} x={70 + i * 36} y={180 - h} width="18" height={h} rx="3" fill={i === 7 ? "#ff1a5c" : "#ff1a5c"} fillOpacity={0.25 + i * 0.09} />
      ))}
      <path d="M79 150 L115 128 L151 136 L187 100 L223 112 L259 76 L295 92 L331 52" fill="none" stroke="#ffd1dd" strokeWidth="2" />
      <circle cx="331" cy="52" r="4" fill="#fff" />
      <path d="M60 50h70M60 62h44" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function ArtCycle() {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="w3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd1dd" />
          <stop offset="100%" stopColor="#ff1a5c" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="#0b0507" />
      <circle cx="200" cy="110" r="120" fill="#ff1a5c" fillOpacity="0.08" />
      <circle cx="200" cy="110" r="66" fill="none" stroke="url(#w3)" strokeWidth="2.5" strokeDasharray="300 115" />
      <path d="M262 84 l8 -18 6 20z" fill="#ffd1dd" />
      <circle cx="200" cy="110" r="40" fill="none" stroke="#ff1a5c" strokeOpacity="0.3" />
      <path d="M184 110 l11 11 22 -24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 - Math.PI / 2
        return <circle key={i} cx={200 + Math.cos(a) * 66} cy={110 + Math.sin(a) * 66} r="5" fill="#0b0507" stroke="#ffb3c7" strokeWidth="2" />
      })}
    </svg>
  )
}

const arts = [ArtStreaks, ArtReport, ArtCycle]

export function WhyChooseSection() {
  return (
    <section className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={s.why.label} title={s.why.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {s.why.items.map((item, i) => {
            const Art = arts[i]
            return (
              <Reveal key={item.t} delay={i * 0.1}>
                <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#121012]/80 transition-colors hover:border-[#ff1a5c]/40">
                  <div className="aspect-[16/9] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                      <Art />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-[1.4rem] font-light leading-snug text-white">{item.t}</h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-white/55">{item.d}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

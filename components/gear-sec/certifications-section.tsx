"use client"

import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading } from "./ui"

type Cert = (typeof s.certs.items)[number]

const accents: Record<string, [string, string]> = {
  OSCP: ["#ff1a5c", "#ff9bb7"],
  CEH: ["#e8e8e8", "#9a9a9a"],
  "ISO 27001": ["#7dd3fc", "#2b6f99"],
  CLAUDE: ["#f0a27a", "#b45f3c"],
}

export function Crest({ code, org, size = 132 }: { code: string; org: string; size?: number }) {
  const [a, b] = accents[code] ?? ["#ff1a5c", "#ff9bb7"]
  const id = code.replace(/\W/g, "")
  const long = code.length > 5
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 120 138" role="img" aria-label={`${code} · ${org}`}>
      <defs>
        <linearGradient id={`cr-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </linearGradient>
        <radialGradient id={`crf-${id}`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#2a1219" />
          <stop offset="100%" stopColor="#0c0608" />
        </radialGradient>
      </defs>
      <path
        d="M60 4 L108 20 V62 C108 96 86 118 60 132 C34 118 12 96 12 62 V20 Z"
        fill={`url(#crf-${id})`}
        stroke={`url(#cr-${id})`}
        strokeWidth="2.2"
      />
      <path
        d="M60 12 L100 25.5 V62 C100 91 81.5 110 60 122.5 C38.5 110 20 91 20 62 V25.5 Z"
        fill="none"
        stroke={a}
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill={a} fillOpacity={0.55}>
          <ellipse cx={30 + i * 2} cy={92 - i * 9} rx="5" ry="2.2" transform={`rotate(${-50 + i * 8} ${30 + i * 2} ${92 - i * 9})`} />
          <ellipse cx={90 - i * 2} cy={92 - i * 9} rx="5" ry="2.2" transform={`rotate(${50 - i * 8} ${90 - i * 2} ${92 - i * 9})`} />
        </g>
      ))}
      <path d="M60 28 l3 6 6.5 1 -4.7 4.6 1.1 6.5 -5.9 -3.1 -5.9 3.1 1.1 -6.5 -4.7 -4.6 6.5 -1z" fill={a} />
      <text
        x="60"
        y="75"
        textAnchor="middle"
        fontFamily="var(--font-chakra), 'Chakra Petch', sans-serif"
        fontWeight="600"
        fontSize={long ? 13 : 21}
        letterSpacing="1"
        fill="#fff"
      >
        {code}
      </text>
      <rect x="22" y="94" width="76" height="16" rx="3" fill={`url(#cr-${id})`} />
      <text
        x="60"
        y="105.5"
        textAnchor="middle"
        fontFamily="var(--font-chakra), 'Chakra Petch', sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="1.2"
        fill="#0b0507"
      >
        {org.toUpperCase()}
      </text>
    </svg>
  )
}

export function CertMarquee() {
  const row = [...s.certs.items, ...s.certs.items, ...s.certs.items]
  return (
    <section className="relative overflow-hidden py-14">
      <Reveal className="text-center">
        <span className="font-tech text-[13px] font-semibold uppercase tracking-[0.18em] text-[#ff7aa0]">{s.certs.label}</span>
      </Reveal>
      <div className="relative mt-8 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="gs-marquee flex w-max items-center gap-14">
          {[...row, ...row].map((c, i) => (
            <div key={i} className="flex items-center gap-4 opacity-80 transition-opacity hover:opacity-100">
              <Crest code={c.code} org={c.org} size={58} />
              <div className="leading-tight">
                <div className="font-tech text-[15px] font-semibold text-white">{c.code}</div>
                <div className="text-[12px] text-white/45">{c.org}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function holderFor(c: Cert) {
  return c.code === "OSCP" ? s.certs.confidential : s.certs.team
}

export function CertificationsSection() {
  return (
    <section id="certificacoes" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label={s.certs.label} title={s.certs.title} sub={s.certs.sub} />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.certs.items.map((c, i) => (
            <Reveal key={c.code} delay={i * 0.08}>
              <div className="group relative flex h-full flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-6 pb-7 pt-8 text-center transition-colors hover:border-[#ff1a5c]/40">
                <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]">
                  <Crest code={c.code} org={c.org} />
                </div>
                <h3 className="mt-5 text-[15px] font-medium leading-snug text-white">{c.name}</h3>
                <div className="mt-auto pt-5 text-[12px] text-white/45">
                  {s.certs.holder}: <span className="text-white/70">{holderFor(c)}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

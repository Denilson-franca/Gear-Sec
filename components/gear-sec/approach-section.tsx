"use client"

import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading } from "./ui"

const LOOP =
  "M300,160 C360,70 500,70 500,160 C500,250 360,250 300,160 C240,70 100,70 100,160 C100,250 240,250 300,160 Z"

function InfinityLoop() {
  return (
    <svg viewBox="60 40 480 240" className="h-auto w-full" aria-hidden="true">
      <defs>
        <filter id="ap-glow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <linearGradient id="ap-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff1a5c" />
          <stop offset="50%" stopColor="#ffb3c7" />
          <stop offset="100%" stopColor="#ff1a5c" />
        </linearGradient>
      </defs>
      <path d={LOOP} fill="none" stroke="#ff1a5c" strokeWidth="10" strokeOpacity="0.35" filter="url(#ap-glow)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={LOOP}
          fill="none"
          stroke="url(#ap-g)"
          strokeWidth={0.6 + i * 0.25}
          strokeOpacity={0.25 + i * 0.12}
          transform={`translate(0 ${(i - 2) * 2.2}) scale(1 ${1 + (i - 2) * 0.012})`}
          style={{ transformOrigin: "300px 160px" }}
        />
      ))}
      <path d={LOOP} fill="none" stroke="#fff" strokeWidth="1.2" strokeDasharray="2 14" strokeOpacity="0.5">
        <animate attributeName="stroke-dashoffset" from="0" to="-160" dur="6s" repeatCount="indefinite" />
      </path>
      <g>
        <circle r="10" fill="#ff1a5c" opacity="0.35" filter="url(#ap-glow)">
          <animateMotion dur="7s" repeatCount="indefinite" path={LOOP} />
        </circle>
        <circle r="3.5" fill="#fff">
          <animateMotion dur="7s" repeatCount="indefinite" path={LOOP} />
        </circle>
      </g>
      <text x="190" y="166" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="300" fontFamily="var(--font-archivo), sans-serif">
        {s.approach.offense}
      </text>
      <text x="410" y="166" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="300" fontFamily="var(--font-archivo), sans-serif">
        {s.approach.defense}
      </text>
    </svg>
  )
}

function Side({ items, align }: { items: string[]; align: "left" | "right" }) {
  return (
    <ul className={`space-y-5 ${align === "left" ? "lg:text-right" : ""}`}>
      {items.map((it, i) => (
        <Reveal key={it} delay={i * 0.07}>
          <li className={`flex items-center gap-3 ${align === "left" ? "lg:flex-row-reverse" : ""}`}>
            <span className="h-px w-8 shrink-0 bg-gradient-to-r from-white/50 to-white/0" />
            <span className="text-[15px] text-white/80">{it}</span>
          </li>
        </Reveal>
      ))}
    </ul>
  )
}

export function ApproachSection() {
  return (
    <section id="abordagem" className="relative overflow-hidden px-4 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_55%,rgba(255,26,92,0.12),transparent)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading label={s.approach.label} title={s.approach.title} sub={s.approach.sub} />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_2fr_1fr]">
          <div className="order-2 lg:order-1">
            <Side items={s.approach.left} align="left" />
          </div>
          <Reveal className="order-1 lg:order-2">
            <InfinityLoop />
          </Reveal>
          <div className="order-3">
            <Side items={s.approach.right} align="right" />
          </div>
        </div>
      </div>
    </section>
  )
}

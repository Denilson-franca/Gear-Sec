"use client"

import { motion } from "framer-motion"
import { FileText, ShieldCheck } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { Reveal } from "./ui"

const sevStyle: Record<number, string> = {
  0: "bg-[#ff1a5c]/15 text-[#ff6b95] ring-[#ff1a5c]/40",
  1: "bg-orange-500/15 text-orange-300 ring-orange-400/30",
  2: "bg-orange-500/15 text-orange-300 ring-orange-400/30",
  3: "bg-yellow-400/10 text-yellow-200 ring-yellow-300/25",
  4: "bg-sky-400/10 text-sky-200 ring-sky-300/25",
}

const statusDot: Record<number, string> = {
  0: "bg-emerald-400",
  1: "bg-emerald-400",
  2: "bg-amber-400",
  3: "bg-emerald-400",
  4: "bg-white/40",
}

function Gauge() {
  const r = 38
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="9" />
      <motion.circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="url(#gsg)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * 0.22 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <defs>
        <linearGradient id="gsg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffb3c7" />
          <stop offset="100%" stopColor="#ff1a5c" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ReportShowcase() {
  return (
    <section className="relative px-3 md:px-6">
      <div className="gs-noise relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(90%_120%_at_50%_0%,#ff4f80_0%,#b3123f_35%,#3a0816_70%,#12060a_100%)] px-4 pb-0 pt-14 md:px-12 md:pt-20">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="font-tech inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-white/80">
              <span className="h-px w-6 bg-white/70" />
              {s.showcase.label}
            </span>
            <h2 className="mt-4 font-display text-[2rem] font-light leading-[1.1] tracking-[-0.02em] text-white md:text-[3rem]">
              {s.showcase.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80 md:text-lg">{s.showcase.sub}</p>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto mt-12 max-w-5xl rounded-t-2xl border border-b-0 border-white/15 bg-[#0d0a0c]/95 shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur md:mt-16"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <div className="ml-3 flex items-center gap-2 text-[12px] text-white/50">
              <FileText className="h-3.5 w-3.5" />
              GearSec_Pentest_Relatorio_v2.pdf
            </div>
          </div>

          <div className="grid gap-4 p-4 md:grid-cols-[220px_1fr] md:p-6">
            <div className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="text-[12px] text-white/45">{s.showcase.client}</div>
                <div className="mt-1 text-[12px] text-white/45">{s.showcase.scope}</div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="relative">
                  <Gauge />
                  <div className="absolute inset-0 flex items-center justify-center font-display text-xl font-light text-white">
                    7.8
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-white/45">{s.showcase.risk}</div>
                  <div className="font-display text-lg text-[#ff6b95]">{s.showcase.high}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="font-display text-2xl font-light text-white">5</div>
                  <div className="text-[11px] leading-tight text-white/45">{s.showcase.findings}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="flex items-center gap-1 font-display text-2xl font-light text-emerald-300">
                    3 <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="text-[11px] leading-tight text-white/45">{s.showcase.fixed}</div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[520px] text-left text-[13px]">
                <thead className="bg-white/[0.03] text-[11px] uppercase tracking-wider text-white/40">
                  <tr>
                    <th className="px-4 py-3 font-medium">{s.showcase.col1}</th>
                    <th className="px-4 py-3 font-medium">{s.showcase.col2}</th>
                    <th className="px-4 py-3 font-medium">{s.showcase.col3}</th>
                    <th className="px-4 py-3 font-medium">{s.showcase.col4}</th>
                  </tr>
                </thead>
                <tbody>
                  {s.showcase.rows.map((r, i) => (
                    <motion.tr
                      key={r.n}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                      className="border-t border-white/[0.06]"
                    >
                      <td className="px-4 py-3.5 text-white/85">{r.n}</td>
                      <td className="px-4 py-3.5">
                        <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${sevStyle[i]}`}>{r.s}</span>
                      </td>
                      <td className="font-tech px-4 py-3.5 text-white/70">{r.c}</td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-2 text-white/65">
                          <span className={`h-1.5 w-1.5 rounded-full ${statusDot[i]}`} />
                          {r.st}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


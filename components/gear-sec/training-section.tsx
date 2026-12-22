"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { AlertTriangle, Lock, ArrowRight, FlaskConical } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading, scrollToId } from "./ui"

const EMAIL = "joana.souza@suaempresa.com.br"
const PASS = "••••••••••"

function PhishingDemo() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-120px" })
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setStep(EMAIL.length + PASS.length + 40)
      return
    }
    let n = 0
    const total = EMAIL.length + PASS.length + 70
    const id = window.setInterval(() => {
      n = n >= total ? 0 : n + 1
      setStep(n)
    }, 70)
    return () => window.clearInterval(id)
  }, [inView])

  const email = EMAIL.slice(0, Math.min(step, EMAIL.length))
  const pass = PASS.slice(0, Math.max(0, Math.min(step - EMAIL.length - 4, PASS.length)))
  const submitted = step > EMAIL.length + PASS.length + 10
  const captured = step > EMAIL.length + PASS.length + 18

  return (
    <div ref={ref} className="relative">
      <div className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(60%_60%_at_60%_40%,rgba(255,26,92,0.25),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0a0c] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.02] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-black/40 px-3 py-1.5 text-[12px]">
            <Lock className="h-3 w-3 shrink-0 text-white/40" />
            <span className="truncate text-white/70">{s.training.demoUrl}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#ff1a5c]/10 px-4 py-2 text-[12px] text-[#ff8fb0]">
          <AlertTriangle className="h-3.5 w-3.5" />
          {s.training.demoWarn}
        </div>

        <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
          <div className="border-b border-white/10 p-6 md:border-b-0 md:border-r">
            <div className="mx-auto max-w-[260px] rounded-xl bg-white p-5 text-[#1b1b1b] shadow-lg">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded bg-[#1f3b73]" />
                <div className="text-[13px] font-semibold">{s.training.demoTitle}</div>
              </div>
              <label className="mt-4 block text-[11px] text-neutral-500">{s.training.demoUser}</label>
              <div data-no-i18n className="mt-1 h-8 truncate rounded border border-neutral-300 px-2 text-[12px] leading-8">
                {email}
                {step <= EMAIL.length ? <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-neutral-800" /> : null}
              </div>
              <label className="mt-3 block text-[11px] text-neutral-500">{s.training.demoPass}</label>
              <div data-no-i18n className="mt-1 h-8 rounded border border-neutral-300 px-2 text-[12px] leading-8 tracking-widest">{pass}</div>
              <div
                className={`mt-4 rounded py-2 text-center text-[12px] font-medium text-white transition-colors ${
                  submitted ? "bg-[#14284f]" : "bg-[#1f3b73]"
                }`}
              >
                {s.training.demoBtn}
              </div>
            </div>
          </div>

          <div className="font-tech bg-black/60 p-5 text-[12px] leading-relaxed text-white/60">
            <div className="text-white/35">$ gearsec-lab --training --isolated</div>
            <div>[*] cloning login.suaempresa.com.br</div>
            <div>[*] look-alike domain: suaempresa-acesso.com</div>
            <div>[*] waiting for target...</div>
            {submitted ? <div className="text-white/80">[+] POST /login 200</div> : null}
            {captured ? (
              <>
                <div className="text-[#ff6b95]">[!] {s.training.demoLog}</div>
                <div className="text-white/80">    user: {EMAIL.replace(/^(.).+(@.+)$/, "$1***$2")}</div>
                <div className="text-white/80">    pass: ********</div>
              </>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/45">
          <FlaskConical className="h-3.5 w-3.5 text-emerald-300" />
          {s.training.demoEnv}
        </div>
      </div>
    </div>
  )
}

export function TrainingSection() {
  return (
    <section id="treinamentos" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading align="left" label={s.training.label} title={s.training.title} sub={s.training.sub} />

          <ol className="relative mt-10 space-y-7 border-l border-white/10 pl-7">
            {s.training.steps.map((st, i) => (
              <Reveal key={st.t} delay={i * 0.08}>
                <li className="relative">
                  <span className="font-tech absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full border border-[#ff1a5c]/60 bg-[#0b0507] text-[12px] font-semibold text-[#ff7aa0]">
                    {i + 1}
                  </span>
                  <h3 className="text-[16px] font-medium text-white">{st.t}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/55">{st.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28">
          <Reveal>
            <PhishingDemo />
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <div className="font-tech text-[12px] font-semibold uppercase tracking-[0.18em] text-white/40">{s.training.topicsTitle}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.training.topics.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[13px] text-white/75">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[13px] text-white/45">{s.training.formats}</p>
            <button
              onClick={() => scrollToId("contato")}
              className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-[#ff1a5c] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#ff3a72]"
            >
              {s.training.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

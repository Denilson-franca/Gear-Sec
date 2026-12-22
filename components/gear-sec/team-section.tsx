"use client"

import { Linkedin } from "lucide-react"
import { s } from "@/lib/i18n-site"
import { Reveal, SectionHeading } from "./ui"

const team = [
  {
    name: "Denilson França",
    role: "Fundador · Security Program Coordinator | Vulnerability Management & Pentest Governance",
    linkedin: "https://www.linkedin.com/in/denilson-fran%C3%A7a-7a959b191/",
    image: "/images/team/ulysses-moniz.png",
  },
  {
    name: "Ulysses Gonçalez Moniz",
    role: "Especialista em Segurança da Informação e Redes",
    linkedin: "https://www.linkedin.com/in/ulysses-gon%C3%A7alez-moniz-0984141b/",
    image: "/images/team/denilson-franca.png",
  },
  {
    name: "Matheus Reis",
    role: "Cientista de Dados",
    linkedin: "https://www.linkedin.com/in/reismatheus9678/",
    image: "/images/team/lucas-stern.png",
  },
  {
    name: "João Pedro Guimarães Pin",
    role: "Analista de Dados",
    linkedin: "https://www.linkedin.com/in/joaopedropin/",
    image: "/images/team/matheus-reis.png",
  },
  {
    name: "Lucas Stern",
    role: "Especialista em RPA",
    linkedin: "https://www.linkedin.com/in/lucasguistern",
    image: "/images/team/joao-pedro-pin.png",
  },
  {
    name: "Confidencial",
    role: "Especialista em Segurança Ofensiva",
    linkedin: null,
    confidential: true,
    image: "/images/team/confidencial.png",
  },
]

export function TeamSection() {
  return (
    <section id="equipe" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label={s.team.label}
          title={s.team.title}
          sub="Profissionais experientes e certificados dedicados à proteção da sua empresa"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <Reveal key={member.name + index} delay={(index % 3) * 0.08}>
              <div className="group flex h-full items-center gap-5 rounded-2xl border border-white/10 bg-[#121012]/70 p-5 transition-colors hover:border-[#ff1a5c]/40">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.confidential ? "Perfil confidencial" : `Foto de ${member.name}`}
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${member.confidential ? "" : "grayscale group-hover:grayscale-0"}`}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[16px] font-medium text-white">{member.name}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-white/50">{member.role}</p>
                  {member.linkedin ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-[#ff7aa0] hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  ) : (
                    <span className="mt-3 inline-flex text-[13px] text-white/35">Perfil Confidencial</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

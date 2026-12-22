"use client"

import { SiteHeader } from "@/components/gear-sec/site-header"
import { HeroSection } from "@/components/gear-sec/hero-section"
import { ReportShowcase } from "@/components/gear-sec/report-showcase"
import { CertMarquee, CertificationsSection } from "@/components/gear-sec/certifications-section"
import { ServicesSection } from "@/components/gear-sec/services-section"
import { TrainingSection } from "@/components/gear-sec/training-section"
import { ApproachSection } from "@/components/gear-sec/approach-section"
import { WhyChooseSection } from "@/components/gear-sec/why-choose-section"
import { TeamSection } from "@/components/gear-sec/team-section"
import { ImpactSection, CtaBand, Footer } from "@/components/gear-sec/closing-sections"
import { ContactSection } from "@/components/gear-sec/contact-section"
import { LanguageSync } from "@/components/gear-sec/language-sync"

export default function GearSecPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      <LanguageSync />
      <SiteHeader />
      <main className="relative">
        <HeroSection />
        <ReportShowcase />
        <CertMarquee />
        <ServicesSection />
        <TrainingSection />
        <ApproachSection />
        <CertificationsSection />
        <WhyChooseSection />
        <TeamSection />
        <ImpactSection />
        <CtaBand />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

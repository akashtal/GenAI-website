import type { Metadata } from "next"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { Hero } from "@/components/home/hero"
import { TechStack } from "@/components/home/tech-stack"
import { ServicesGrid } from "@/components/home/services-grid"
import { SeoSplit } from "@/components/home/seo-split"
import { WorkShowcase } from "@/components/home/work-showcase"
import { ProcessSteps } from "@/components/home/process-steps"
import { WhyUs } from "@/components/home/why-us"
import { IndustriesLocations } from "@/components/home/industries-locations"
import { Faq } from "@/components/site/faq"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <Hero />
        <TechStack />
        <ServicesGrid />
        <SeoSplit />
        <WorkShowcase />
        <ProcessSteps />
        <WhyUs />
        <IndustriesLocations />
        <Faq />
        <CtaBand location="home_cta" />
      </main>
      <SiteFooter />
    </div>
  )
}

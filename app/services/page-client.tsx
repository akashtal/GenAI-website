import Link from "next/link"
import { ArrowRight, CalendarCheck, FileText, Hammer, LifeBuoy } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { Accent, AccentBright, Button, IconTile, PageHero, SectionHeading, type TileTone } from "@/components/site/ui"
import { serviceLinks } from "@/components/site/nav-data"
import { TypingText } from "@/components/site/typing-text"
import { SERVICES } from "@/lib/services-data"

// Detail pages come from lib/services-data – each card links to its own SEO landing page.
const featuresBySlug = Object.fromEntries(SERVICES.map((s) => [`/services/${s.slug}`, { features: s.features.slice(0, 5).map((f) => f.title), sub: s.subheadline, price: s.priceFrom }]))

const marketing = {
  sub: "Data-driven marketing that increases your visibility on Google, Maps and AI search and turns visitors into customers.",
  features: ["SEO optimisation", "Google Business Profile", "Social media marketing", "Performance marketing", "Analytics & reporting"],
  price: undefined,
}

const steps: { title: string; body: string; icon: typeof FileText; tone: TileTone }[] = [
  { title: "Discovery", body: "We understand your goals, users and budget in a free consultation.", icon: CalendarCheck, tone: "peach" },
  { title: "Strategy & quote", body: "A clear scope, timeline, architecture and fixed price in writing.", icon: FileText, tone: "lilac" },
  { title: "Design & development", body: "Agile sprints with a live demo link every week.", icon: Hammer, tone: "sky" },
  { title: "Launch & support", body: "We deploy, train your team and keep improving it.", icon: LifeBuoy, tone: "sage" },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero
          crumbs={[{ name: "Services" }]}
          eyebrow="Our services"
          title={
            <>
              Custom software &amp; <AccentBright>AI development services</AccentBright>
              <span className="mt-3 block text-[0.6em] leading-tight tracking-[-0.02em] text-white">{" "}in <TypingText /></span>
            </>
          }
          intro="Websites, mobile apps, custom software, CRM/ERP and AI, designed, built and supported end-to-end for businesses across India and worldwide."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "services_hero" }}>
              Get a Free Quote
            </Button>
            <Button href="/pricing" variant="outlineLight">
              See pricing
            </Button>
          </div>
        </PageHero>

        <section aria-labelledby="all-services" className="px-4 py-20 lg:py-28">
          <SectionHeading
            id="all-services"
            eyebrow="What we do"
            title={
              <>
                One team for <Accent>everything digital</Accent>
              </>
            }
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceLinks.map((s) => {
              const d = featuresBySlug[s.href] ?? marketing
              return (
                <article key={s.name} id={s.href.split("/").pop()} className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]">
                  <div className="flex items-start justify-between gap-4">
                    <IconTile icon={s.icon} tone={s.tone} size="lg" />
                    {d.price && (
                      <span className="rounded-full bg-sage px-3 py-1 text-xs font-extrabold text-mint">From ₹{d.price.amount.toLocaleString("en-IN")}</span>
                    )}
                  </div>
                  <h2 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{s.name}</h2>
                  <p className="mt-2 leading-relaxed text-body">{d.sub}</p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {d.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm font-semibold text-navy/80">
                        <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={s.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                    Explore {s.name.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="our-process" className="bg-mist px-4 py-20 lg:py-28">
          <SectionHeading
            id="our-process"
            eyebrow="Our process"
            title={
              <>
                A simple process, <Accent>clear at every step</Accent>
              </>
            }
          />
          <ol className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-white p-7 ring-1 ring-line">
                <div className="flex items-center justify-between">
                  <IconTile icon={s.icon} tone={s.tone} size="lg" />
                  <span className="text-5xl font-extrabold text-navy/10" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <CtaBand location="services_cta" />
      </main>
      <SiteFooter />
    </div>
  )
}

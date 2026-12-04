import Link from "next/link"
import { ArrowRight, Clock, Code2, Database, FileCheck, Globe, MapPin, MessagesSquare, Smartphone, Zap, type LucideIcon } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { Accent, AccentBright, Button, Check, Eyebrow, IconTile, PageHero, SectionHeading, tileTones, type TileTone } from "@/components/site/ui"
import { WhatsAppIcon } from "@/components/whatsapp-float"
import { SITE, whatsappLink } from "@/lib/site"
import { TypingText } from "@/components/site/typing-text"
import { SERVICES, SERVICE_MARKETS, type IconKey, type ServiceData } from "@/lib/services-data"


const assurances: { icon: LucideIcon; label: string; tone: TileTone }[] = [
  { icon: FileCheck, label: "Fixed quote before we start", tone: "peach" },
  { icon: Clock, label: "Reply within 24 hours", tone: "lilac" },
  { icon: MessagesSquare, label: "Weekly demos & updates", tone: "sage" },
  { icon: Globe, label: "Clients in India & abroad", tone: "sky" },
]

const iconMap: Record<IconKey, LucideIcon> = { globe: Globe, code: Code2, smartphone: Smartphone, database: Database, zap: Zap }

const tones = Object.keys(tileTones) as TileTone[]

export function ServicePageTemplate({ service, crumbs }: { service: ServiceData; crumbs?: { name: string; href?: string }[] }) {
  const HeroIcon = iconMap[service.icon] ?? Globe
  const related = SERVICES.filter((s) => s.slug !== service.slug)
  const waMessage = `Hi! I'm interested in ${service.name.toLowerCase()} and would like a quote.`
  const isService = SERVICES.some((s) => s.slug === service.slug)

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero
          crumbs={crumbs ?? (isService ? [{ name: "Services", href: "/services" }, { name: service.shortName }] : [{ name: service.shortName }])}
          eyebrow={service.badge}
          title={
            <>
              {service.headline} <AccentBright>{service.headlineAccent}</AccentBright>
              {isService && <span className="mt-3 block text-[0.6em] leading-tight tracking-[-0.02em] text-white">{" "}for businesses in <TypingText /></span>}
            </>
          }
          intro={service.subheadline}
          aside={
            <div className="rounded-3xl bg-white p-6 text-navy sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-amber text-white">
                  <HeroIcon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-lg font-extrabold leading-tight">{service.name}</p>
                  {service.priceFrom && <p className="text-sm font-bold text-mint">{service.priceFrom.note}</p>}
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {assurances.map((a) => (
                  <li key={a.label} className="flex items-center gap-3 text-sm font-semibold text-body">
                    <IconTile icon={a.icon} tone={a.tone} size="sm" />
                    {a.label}
                  </li>
                ))}
              </ul>
            </div>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "service_hero", service: service.slug }}>
              Get a Free Quote
            </Button>
            <Button href={whatsappLink(waMessage)} variant="whatsapp" external event="contact_whatsapp" params={{ location: "service_hero", service: service.slug }}>
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </Button>
          </div>
        </PageHero>

        {/* Answer-first block for Google AI Overviews / ChatGPT / Perplexity */}
        <section aria-labelledby="summary-heading" className="px-4 pt-16 lg:pt-20">
          <div className="mx-auto max-w-5xl rounded-[1.75rem] bg-mist p-7 ring-1 ring-line sm:p-10">
            <Eyebrow>At a glance</Eyebrow>
            <h2 id="summary-heading" className="mt-4 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {service.name}: the short answer
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink">{service.summary}</p>
            <p className="mt-4 leading-relaxed text-body">{service.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-bold text-mute">
                <MapPin className="size-4 text-brand" aria-hidden="true" /> Serving:
              </span>
              {SERVICE_MARKETS.map((m) => (
                <span key={m} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy ring-1 ring-line">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section aria-labelledby="features-heading" className="px-4 py-20 lg:py-24">
          <SectionHeading
            id="features-heading"
            eyebrow="What's included"
            title={service.featuresTitle ?? <>What our {service.shortName.toLowerCase()} service <Accent>includes</Accent></>}
            intro="End-to-end delivery: design, build, launch and support."
          />
          <ul className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f, i) => (
              <li key={f.title} className="rounded-3xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]">
                <span className={`inline-flex size-12 items-center justify-center rounded-2xl text-lg font-extrabold ${tileTones[tones[i % tones.length]]}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-navy">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{f.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Why us */}
        <section aria-labelledby="why-heading" className="bg-mist px-4 py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Why choose us</Eyebrow>
              <h2 id="why-heading" className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-navy sm:text-4xl">
                Why businesses choose <Accent>{SITE.name}</Accent>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-body">
                Whether you&apos;re a startup, a growing business in India, or a company in the UK, USA or Middle East looking for a reliable offshore team,
                you get senior-level engineering, clear communication and pricing that makes sense.
              </p>
              {service.priceFrom && (
                <Link href="/pricing" className="mt-7 inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-extrabold text-mint hover:bg-[#d7f3e5]">
                  {service.priceFrom.note} · See full pricing <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </div>
            <ul className="space-y-3 rounded-3xl bg-white p-7 ring-1 ring-line">
              {service.benefits.map((b) => (
                <Check key={b}>{b}</Check>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ – native <details> so answers are always in the HTML for search & AI crawlers */}
        <section aria-labelledby="faq-heading" className="px-4 py-20 lg:py-24">
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title={
              <>
                {service.shortName}: <Accent>frequently asked questions</Accent>
              </>
            }
          />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {service.faqs.map((faq, i) => (
              <details
                key={faq.question}
                open={i === 0}
                className="group rounded-2xl bg-white ring-1 ring-line open:shadow-[0_20px_40px_-28px_rgba(20,23,58,0.45)] open:ring-brand/30 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5">
                  <h3 className="text-left text-base font-extrabold text-navy sm:text-lg">{faq.question}</h3>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-colors group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-body">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <CtaBand title={service.ctaTitle} intro={service.ctaDescription} location={`service_${service.slug}`} />

        {/* Related services (internal linking) */}
        <section aria-labelledby="related-heading" className="px-4 pb-10">
          <div className="mx-auto max-w-6xl">
            <h2 id="related-heading" className="text-xl font-extrabold text-navy">
              Other services
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r, i) => {
                const Icon = iconMap[r.icon]
                return (
                  <Link key={r.slug} href={`/services/${r.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-line transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-28px_rgba(20,23,58,0.5)]">
                    <IconTile icon={Icon} tone={tones[i % tones.length]} size="sm" />
                    <span className="flex-1 text-sm font-bold text-navy">{r.name}</span>
                    <ArrowRight className="size-4 text-mute transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

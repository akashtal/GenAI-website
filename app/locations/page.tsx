import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Globe2, MapPin, Mountain } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { Accent, AccentBright, Button, Check, Eyebrow, IconTile, PageHero, SectionHeading, type TileTone } from "@/components/site/ui"
import { INDIA_CITIES, INTERNATIONAL_MARKETS, LOCATION_PAGES } from "@/lib/locations-data"
import { neCities } from "@/components/site/nav-data"
import { TypingText } from "@/components/site/typing-text"
import { SITE } from "@/lib/site"

const path = "/locations"

export const metadata: Metadata = {
  title: "Locations We Serve – India & Worldwide",
  description:
    "Gen AI Digital Solutions builds websites, apps and software for businesses across India (Guwahati HQ, Northeast, Delhi, Mumbai, Bengaluru and more) and in the UK, USA, UAE and Australia.",
  alternates: { canonical: path },
  openGraph: { url: path, title: `Locations We Serve | ${SITE.name}` },
}

const indiaCards: { title: string; blurb: string; href: string; icon: typeof Globe2; tone: TileTone }[] = [
  { title: "Guwahati (HQ)", blurb: "Our headquarters. Meet the team in person for the first discussion and the handover.", href: "/web-development-company-guwahati", icon: Building2, tone: "peach" },
  { title: "Northeast India", blurb: "All eight states: Assam, Meghalaya, Tripura, Manipur, Mizoram, Nagaland, Arunachal and Sikkim.", href: "/northeast-india", icon: Mountain, tone: "sage" },
  { title: "All of India", blurb: "Remote delivery to every state, from Delhi NCR, Mumbai and Bengaluru to Tier-2 and Tier-3 cities.", href: "/locations/india", icon: MapPin, tone: "lilac" },
]

const intlTones: TileTone[] = ["sky", "butter", "rose", "peach"]

export default function LocationsPage() {
  const international = LOCATION_PAGES.filter((l) => l.group === "international")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Locations served by Gen AI Digital Solutions",
        itemListElement: [
          ...indiaCards.map((c) => ({ title: c.title, href: c.href })),
          ...international.map((l) => ({ title: l.cardTitle, href: `/locations/${l.slug}` })),
        ].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${SITE.url}${c.href}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE.url}${path}` },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main>
        <PageHero
          crumbs={[{ name: "Locations" }]}
          eyebrow="Where we work"
          title={
            <>
              Based in Guwahati, <AccentBright>working worldwide</AccentBright>
              <span className="mt-3 block text-[0.6em] leading-tight tracking-[-0.02em] text-white">{" "}with clients in <TypingText words={["India", "North East", "Assam", "the UK", "the USA", "the UAE", "Australia"]} /></span>
            </>
          }
          intro="Our team is headquartered in Guwahati, Assam. We build websites, apps and software for businesses in every Indian state and for clients in the UK, USA, UAE, Australia and beyond, delivered remotely with weekly demos."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "locations_hero" }}>
              Get a Free Quote
            </Button>
            <Button href="#international" variant="outlineLight">
              International clients
            </Button>
          </div>
        </PageHero>

        {/* India */}
        <section aria-labelledby="india-heading" className="px-4 py-20 lg:py-24">
          <SectionHeading
            id="india-heading"
            eyebrow="India"
            title={
              <>
                Serving businesses <Accent>across India</Accent>
              </>
            }
            intro="One office in Guwahati, clients in every state. Pick your region to see how we work there."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
            {indiaCards.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]"
              >
                <IconTile icon={c.icon} tone={c.tone} size="lg" />
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{c.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-body">{c.blurb}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                  View page <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-8 grid max-w-6xl gap-5 lg:grid-cols-2">
            <div className="rounded-3xl bg-mist p-7">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Cities we work with</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {INDIA_CITIES.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-navy ring-1 ring-line">
                    {c}
                  </li>
                ))}
                <li className="rounded-full px-3.5 py-1.5 text-sm font-bold text-mute">+ every other state</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-mist p-7">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand">Across the Northeast</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {neCities.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-navy ring-1 ring-line">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* International */}
        <section id="international" aria-labelledby="intl-heading" className="scroll-mt-28 bg-mist px-4 py-20 lg:py-24">
          <SectionHeading
            id="intl-heading"
            eyebrow="International"
            title={
              <>
                Your offshore team <Accent>in India</Accent>
              </>
            }
            intro="Fixed quotes in your currency, working hours that overlap yours, and the same senior team our Indian clients get."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {international.map((l, i) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}`}
                className="group flex flex-col rounded-3xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]"
              >
                <IconTile icon={Globe2} tone={intlTones[i % intlTones.length]} size="lg" />
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{l.cardTitle}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-body">{l.cardBlurb}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                  View page <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 rounded-3xl bg-white p-7 ring-1 ring-line sm:p-9 lg:grid-cols-2">
            <div>
              <Eyebrow>Also working with</Eyebrow>
              <ul className="mt-4 flex flex-wrap gap-2">
                {INTERNATIONAL_MARKETS.map((m) => (
                  <li key={m} className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-bold text-navy">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="space-y-3">
              <Check>Quotes in GBP, USD, AED, AUD or INR</Check>
              <Check>NDA on request; you own all code and IP</Check>
              <Check>Weekly demo links and written updates</Check>
              <Check>Calls scheduled inside your working hours</Check>
            </ul>
          </div>
        </section>

        <CtaBand location="locations_cta" />
      </main>
      <SiteFooter />
    </div>
  )
}

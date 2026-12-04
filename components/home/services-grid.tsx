import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { serviceLinks } from "@/components/site/nav-data"
import { Accent, IconTile, SectionHeading } from "@/components/site/ui"

const details: Record<string, { body: string; tags: string[] }> = {
  "/services/web-development": { body: "Fast, SEO-ready business websites and e-commerce stores that turn visitors into enquiries.", tags: ["Next.js", "WordPress", "E-commerce"] },
  "/services/mobile-app-development": { body: "Android & iOS apps from one codebase: booking, delivery, loyalty and B2B ordering apps.", tags: ["React Native", "Flutter"] },
  "/services/custom-software-development": { body: "Dashboards, portals and internal tools that replace spreadsheets and manual work.", tags: ["Web apps", "APIs", "Cloud"] },
  "/services/crm-erp-development": { body: "Track leads, stock, billing and staff in one place, built around how your business runs.", tags: ["Inventory", "Billing", "HR"] },
  "/services/ai-solutions": { body: "WhatsApp and website chatbots that answer customers 24/7 and qualify leads for you.", tags: ["WhatsApp bots", "GPT", "Claude"] },
  "/services": { body: "Get found on Google, Maps and AI search with technical SEO, Google Business Profile and content.", tags: ["SEO", "GEO", "Google Ads"] },
}

export function ServicesGrid() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-mist px-4 py-20 lg:py-28">
      <SectionHeading
        id="services-heading"
        eyebrow="What we build"
        title={
          <>
            End-to-end <Accent>digital solutions</Accent> under one roof
          </>
        }
        intro="Pick what you need today. The same team will grow it with you tomorrow."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {serviceLinks.map((s) => {
          const d = details[s.href]
          return (
            <Link
              key={s.name}
              href={s.href}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-line transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)] hover:ring-transparent"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-amber transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true" />
              <IconTile icon={s.icon} tone={s.tone} size="lg" />
              <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{s.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-body">{d.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <span key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-navy/70">
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import { industryLinks } from "@/components/site/nav-data"
import { INDIA_CITIES } from "@/lib/locations-data"
import { Accent, IconTile, SectionHeading } from "@/components/site/ui"

export function IndustriesLocations() {
  return (
    <section aria-labelledby="industries-heading" className="px-4 py-20 lg:py-28">
      <SectionHeading
        id="industries-heading"
        eyebrow="Industries & locations"
        title={
          <>
            Built in Guwahati, <Accent>used from Assam to London</Accent>
          </>
        }
        intro="Local businesses get a team they can actually meet. Clients across India, the UK and the Gulf get senior developers at a fair price."
      />

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-12">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
          {industryLinks.map((ind) => (
            <li key={ind.name}>
              <Link href={ind.href} className="group flex h-full flex-col gap-4 rounded-3xl bg-white p-5 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(20,23,58,0.45)]">
                <IconTile icon={ind.icon} tone={ind.tone} />
                <span className="font-extrabold leading-snug text-navy group-hover:text-brand">{ind.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-9 lg:col-span-5">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand-bright/25 blur-3xl" />
          <span className="relative inline-flex size-12 items-center justify-center rounded-2xl bg-brand text-white">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <h3 className="relative mt-5 text-2xl font-extrabold tracking-tight">Across India &amp; worldwide</h3>
          <p className="relative mt-3 leading-relaxed text-white/75">Headquartered in Guwahati, with clients in every Indian state and abroad. In-person meetings in Guwahati, remote delivery everywhere else.</p>
          <ul className="relative mt-6 flex flex-wrap gap-2">
            {[...INDIA_CITIES.filter((c) => c !== "Guwahati").slice(0, 8), "Guwahati", "UK", "USA", "UAE", "Australia"].map((c) => (
              <li key={c} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white/90 ring-1 ring-white/10">
                {c}
              </li>
            ))}
          </ul>
          <div className="relative mt-8 flex flex-col gap-2 sm:flex-row sm:gap-5">
            <Link href="/locations" className="inline-flex items-center gap-1.5 font-bold text-brand-bright hover:text-amber">
              All locations <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/locations#international" className="inline-flex items-center gap-1.5 font-bold text-brand-bright hover:text-amber">
              International clients <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

import type { ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { faqs } from "@/components/home-faq-section"
import { Accent, SectionHeading } from "@/components/site/ui"

// Same answer-first FAQs and FAQPage structured data as before; only the look changed.
// Native <details> keeps every answer in the server HTML for Google and AI crawlers.
export function Faq({ items = faqs, title }: { items?: { q: string; a: string }[]; title?: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <section id="faq" aria-labelledby="faq-heading" className="px-4 py-20 lg:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SectionHeading
        id="faq-heading"
        eyebrow="FAQ"
        title={
          title ?? (
            <>
              Questions businesses <Accent>ask us</Accent>
            </>
          )
        }
      />
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {items.map((f, i) => (
          <details
            key={f.q}
            open={i === 0}
            className="group rounded-2xl bg-white ring-1 ring-line transition-shadow open:shadow-[0_20px_40px_-28px_rgba(20,23,58,0.45)] open:ring-brand/30 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5">
              <h3 className="text-left text-base font-extrabold text-navy sm:text-lg">{f.q}</h3>
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-colors group-open:bg-brand group-open:text-white">
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-6 pb-6 leading-relaxed text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

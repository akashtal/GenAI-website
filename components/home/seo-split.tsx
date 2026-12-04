import Image from "next/image"
import { Gauge, Search, Smartphone } from "lucide-react"
import goti from "@/public/goti.png"
import { Accent, Button, Check, Eyebrow } from "@/components/site/ui"

export function SeoSplit() {
  return (
    <section aria-labelledby="seo-heading" className="px-4 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>Websites that rank</Eyebrow>
          <h2 id="seo-heading" className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-navy sm:text-5xl lg:text-[3.4rem]">
            SEO-friendly <br className="hidden sm:block" />
            <Accent>website development</Accent>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            A beautiful site is useless if nobody finds it. Every website we build is fast, mobile-first and structured for Google,
            Google Maps and AI search engines like ChatGPT and Perplexity, so it brings you enquiries, not just compliments.
          </p>
          <ul className="mt-8 space-y-4">
            <Check>Clean, fast code that passes Google&apos;s Core Web Vitals</Check>
            <Check>Local SEO set-up: Google Business Profile, schema and location pages</Check>
            <Check>Structured data and llms.txt so AI assistants can quote your business</Check>
            <Check>Analytics and conversion tracking from day one</Check>
          </ul>
          <div className="mt-9">
            <Button href="/services/web-development" variant="dark" arrow>
              Explore website development
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-peach via-white to-lilac" aria-hidden="true" />
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-40px_rgba(20,23,58,0.55)] ring-1 ring-line">
            <div className="flex gap-1.5 bg-mist px-3 py-2.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <Image src={goti} alt="Company website built by Gen AI Digital Solutions" placeholder="blur" sizes="(min-width: 1024px) 560px, 92vw" quality={70} className="h-auto w-full" />
          </div>
          <ul className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: Gauge, label: "Fast load", tone: "bg-sage text-mint" },
              { icon: Smartphone, label: "Mobile-first", tone: "bg-lilac text-violet" },
              { icon: Search, label: "Google + AI ready", tone: "bg-peach text-brand" },
            ].map((b) => (
              <li key={b.label} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-3 text-center ring-1 ring-line">
                <span className={`inline-flex size-9 items-center justify-center rounded-xl ${b.tone}`}>
                  <b.icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-navy">{b.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

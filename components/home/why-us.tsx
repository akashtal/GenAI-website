import { Code2, Headphones, IndianRupee, ShieldCheck } from "lucide-react"
import { Accent, Button, Check, Eyebrow, IconTile, type TileTone } from "@/components/site/ui"

const reasons: { title: string; body: string; icon: typeof Code2; tone: TileTone }[] = [
  { title: "Fixed, fair pricing", body: "A written quote before we start. Typically 40–60% of UK/US agency rates.", icon: IndianRupee, tone: "peach" },
  { title: "You own the code", body: "Full source code, accounts and data are yours. No lock-in.", icon: Code2, tone: "lilac" },
  { title: "Real support", body: "Fixes, updates and help after launch, on WhatsApp, phone or email.", icon: Headphones, tone: "sage" },
  { title: "Secure by default", body: "HTTPS, backups, role-based access and clean, documented code.", icon: ShieldCheck, tone: "sky" },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-mist px-4 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 id="why-heading" className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
            Your digital partner, <Accent>from idea to growth</Accent>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            A senior team based in Guwahati. You talk directly to the people building your product, never a sales layer.
          </p>
          <ul className="mt-8 space-y-4">
            <Check>Modern, conversion-focused UI/UX design</Check>
            <Check>SEO-optimised code that Google can crawl</Check>
            <Check>Responsive on phones, tablets and laptops</Check>
          </ul>
          <div className="mt-9">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "why_us" }}>
              Request a project estimate
            </Button>
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r, i) => (
            <li key={r.title} className={`rounded-3xl bg-white p-7 ring-1 ring-line ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
              <IconTile icon={r.icon} tone={r.tone} size="lg" />
              <h3 className="mt-5 text-lg font-extrabold tracking-tight text-navy">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

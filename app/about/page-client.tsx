import { Award, Briefcase, Clock, FolderCheck, Globe, Heart, Rocket, Sparkles, Target, Users } from "lucide-react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { Accent, AccentBright, Button, Check, Eyebrow, IconTile, PageHero, SectionHeading, type TileTone } from "@/components/site/ui"
import { RegistrationRow } from "@/components/site/trust-badges"
import { WhatsAppIcon } from "@/components/whatsapp-float"
import { TypingText } from "@/components/site/typing-text"
import { whatsappLink } from "@/lib/site"

// Keep these consistent with the homepage – inconsistent numbers destroy trust.
const stats: { value: string; label: string; icon: typeof Rocket; tone: TileTone }[] = [
  { value: "17+", label: "Projects delivered", icon: FolderCheck, tone: "butter" },
  { value: "15+", label: "Happy clients", icon: Users, tone: "peach" },
  { value: "5+", label: "Team members", icon: Briefcase, tone: "lilac" },
  { value: "4+", label: "Years experience", icon: Clock, tone: "sage" },
]

const values: { icon: typeof Target; title: string; body: string; tone: TileTone }[] = [
  { icon: Target, title: "Impact driven", body: "We measure success by enquiries, sales and hours saved, not by lines of code.", tone: "peach" },
  { icon: Users, title: "Client centric", body: "You talk directly to the people building your product. Long-term partnerships, built on trust.", tone: "lilac" },
  { icon: Globe, title: "Global standards", body: "World-class engineering practices on every project, whether it's for Guwahati or London.", tone: "sky" },
  { icon: Award, title: "Craft & quality", body: "Clean, documented, tested code that your next developer will thank you for.", tone: "butter" },
  { icon: Sparkles, title: "Practical innovation", body: "We use AI and new tech where it pays off for your business, not for buzzwords.", tone: "rose" },
  { icon: Heart, title: "Care after launch", body: "We stay on for fixes, updates and growth. Your launch day is our starting line.", tone: "sage" },
]

const flagship = [
  { title: "AI-Powered Video Analytics Engine", sector: "Industrial sector", tech: ["Next.js", "Node.js", "MongoDB", "AI Vision"], body: "Real-time detection of safety violations (helmet, jacket, boots) from live industrial camera feeds, with an analytics dashboard, REST APIs and automated alerts." },
  { title: "Omnichannel E-commerce Platform", sector: "Retail technology", tech: ["React", "Express", "Payment gateways"], body: "High-conversion e-commerce with advanced cart management, smooth checkout and third-party API integrations." },
  { title: "Enterprise Management Dashboard", sector: "Corporate solutions", tech: ["Next.js", "SQL", "Data visualisation"], body: "An admin dashboard for day-to-day operations with role-based access control and real-time reporting." },
  { title: "Lead Generation & CRM Portal", sector: "B2B services", tech: ["Next.js", "Tailwind", "Nodemailer"], body: "Fast landing pages with a secure CRM backend that captures, validates and routes leads to email and database." },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero
          crumbs={[{ name: "About us" }]}
          eyebrow="About Gen AI Digital Solutions"
          title={
            <>
              Transforming ideas into <AccentBright>digital reality</AccentBright>
              <span className="mt-3 block text-[0.6em] leading-tight tracking-[-0.02em] text-white">{" "}for businesses in <TypingText /></span>
            </>
          }
          intro="We're a Guwahati-based team of engineers and designers building websites, mobile apps, custom software and AI solutions for businesses across Northeast India, India and the world."
          aside={
            <ul className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <li key={s.label} className="rounded-2xl bg-white p-4 text-navy sm:p-5">
                  <IconTile icon={s.icon} tone={s.tone} size="sm" />
                  <p className="mt-3 text-3xl font-extrabold tracking-tight">{s.value}</p>
                  <p className="text-sm font-semibold text-mute">{s.label}</p>
                </li>
              ))}
            </ul>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "about_hero" }}>
              Start a project
            </Button>
            <Button href={whatsappLink()} variant="whatsapp" external event="contact_whatsapp" params={{ location: "about_hero" }}>
              <WhatsAppIcon className="size-5" /> WhatsApp us
            </Button>
          </div>
        </PageHero>

        {/* Story */}
        <section aria-labelledby="story-heading" className="px-4 py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 id="story-heading" className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
                Engineering that&apos;s <Accent>built for results</Accent>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-body">
                Gen AI Digital Solutions started with a simple idea: businesses in Northeast India deserve the same quality of software as companies in
                Bengaluru or London, without the big-city price tag or the runaround.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-body">
                Today we build full-stack web apps, Android &amp; iOS apps, CRM/ERP systems and AI tools with Next.js, React Native, Node.js and modern AI
                models, for clients from Guwahati to the UK. We don&apos;t just write code; we design systems that save time, bring in customers and keep
                working long after launch.
              </p>
              <ul className="mt-8 space-y-4">
                <Check>Direct access to the engineers building your product</Check>
                <Check>Fixed quotes, weekly demos and full code ownership</Check>
                <Check>Support, hosting and growth help after launch</Check>
              </ul>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { t: "Full-stack architecture", s: "Current focus", b: "Scalable web apps on the MERN stack and Next.js, with secure authentication, fast databases and clean UI." },
                { t: "Digital transformation", s: "Specialised expertise", b: "Custom platforms, payment gateways, integrations and performance fixes for high-traffic businesses." },
              ].map((h, i) => (
                <div key={h.t} className={`rounded-3xl p-7 ${i === 0 ? "bg-navy text-white" : "bg-peach text-navy sm:mt-10"}`}>
                  <p className={`text-xs font-extrabold uppercase tracking-wider ${i === 0 ? "text-brand-bright" : "text-brand"}`}>{h.s}</p>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight">{h.t}</h3>
                  <p className={`mt-3 leading-relaxed ${i === 0 ? "text-white/75" : "text-body"}`}>{h.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section aria-labelledby="values-heading" className="bg-mist px-4 py-20 lg:py-28">
          <SectionHeading
            id="values-heading"
            eyebrow="Why partner with us"
            title={
              <>
                Driven by results, <Accent>powered by innovation</Accent>
              </>
            }
            intro="Every product we ship is built to be scalable, secure and easy to grow."
          />
          <ul className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="rounded-3xl bg-white p-7 ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]">
                <IconTile icon={v.icon} tone={v.tone} size="lg" />
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{v.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Flagship projects */}
        <section aria-labelledby="flagship-heading" className="px-4 py-20 lg:py-28">
          <SectionHeading
            id="flagship-heading"
            eyebrow="Flagship projects"
            title={
              <>
                Work we&apos;re <Accent>proud of</Accent>
              </>
            }
          />
          <ul className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-2">
            {flagship.map((p, i) => (
              <li key={p.title} className="flex gap-5 rounded-3xl bg-white p-7 ring-1 ring-line">
                <span className="text-4xl font-extrabold tracking-tight text-brand/25" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-brand">{p.sector}</p>
                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-navy">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-body">{p.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-bold text-navy/70">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-6">
            <Button href="/projects" variant="dark" arrow>
              See the full portfolio
            </Button>
            <RegistrationRow />
          </div>
        </section>

        <CtaBand location="about_cta" />
      </main>
      <SiteFooter />
    </div>
  )
}

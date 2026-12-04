import { Clock, FolderCheck, Rocket, Users, Zap } from "lucide-react"
import { Button, HeroDecor, IconTile, type TileTone } from "@/components/site/ui"
import { GoogleRatingChip, RegistrationPill, RegistrationRow } from "@/components/site/trust-badges"
import { TypingText } from "@/components/site/typing-text"
import { AuditForm } from "./audit-form"
import { HeroScene } from "./hero-scene"

// Keep these consistent with the About page – inconsistent numbers destroy trust.
const stats: { value: string; label: string; icon: typeof Rocket; tone: TileTone }[] = [
  { value: "17+", label: "Products delivered", icon: FolderCheck, tone: "butter" },
  { value: "15+", label: "Happy clients", icon: Users, tone: "peach" },
  { value: "4+", label: "Years building", icon: Rocket, tone: "lilac" },
  { value: "24h", label: "Reply guarantee", icon: Clock, tone: "sage" },
]

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-3 pt-3 sm:px-4">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-navy text-white sm:rounded-[2.25rem]">
        <HeroDecor />
        <div className="relative grid gap-12 px-5 pb-36 pt-10 sm:px-10 sm:pb-40 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:pb-44 lg:pt-16">
          <div className="lg:col-span-7">
            <RegistrationPill />
            <h1 id="hero-heading" className="mt-7 text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]">
              Website, App &amp; Software Development <span className="block">in <TypingText /></span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
              We build fast websites, Android &amp; iOS apps, CRM/ERP systems and AI chatbots for businesses across Assam,
              Northeast India and worldwide. Fixed quote up front, a live demo every week, support after launch.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact#quote" arrow event="cta_click" params={{ location: "hero_primary" }}>
                Get a Free Quote
              </Button>
              <Button href="/projects" variant="outlineLight">
                View Our Work
              </Button>
            </div>
            <AuditForm />
          </div>

          {/* Isometric 3D illustration (pure CSS, see hero-scene.tsx) */}
          <div className="relative -mt-6 h-[18rem] sm:h-[24rem] lg:col-span-5 lg:mt-0 lg:h-auto lg:min-h-[30rem]">
            <HeroScene />
            <div className="absolute bottom-6 left-0 hidden items-center gap-3 rounded-2xl lg:flex bg-white px-4 py-3 text-navy shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-bright to-amber text-white">
                <Zap className="size-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-extrabold">Weekly</span>
                <span className="block text-xs font-semibold text-mute">live demo links</span>
              </span>
            </div>
            <GoogleRatingChip className="absolute right-4 top-0" />
          </div>
        </div>
      </div>

      {/* Stats panel overlapping the bottom of the hero card */}
      <div className="relative z-10 mx-auto -mt-24 max-w-6xl px-2 sm:-mt-28 sm:px-6">
        <div className="rounded-[1.5rem] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)] ring-1 ring-line sm:p-8">
          <dl className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-3 sm:gap-4">
                <IconTile icon={s.icon} tone={s.tone} size="lg" />
                <div>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{s.value}</dd>
                  <dd className="text-xs font-semibold text-mute sm:text-sm">{s.label}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-6 border-t border-line pt-5">
            <RegistrationRow />
          </div>
        </div>
      </div>
    </section>
  )
}

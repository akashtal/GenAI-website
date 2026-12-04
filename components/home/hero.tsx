import Image from "next/image"
import { Clock, FolderCheck, Rocket, Users, Zap } from "lucide-react"
import videoImg from "@/public/video.png"
import hashviewImg from "@/public/6.jpeg"
import { AccentBright, Button, HeroDecor, IconTile, type TileTone } from "@/components/site/ui"
import { GoogleRatingChip, RegistrationPill, RegistrationRow } from "@/components/site/trust-badges"
import { AuditForm } from "./audit-form"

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
              Website, App &amp; Software Development <AccentBright>in Guwahati</AccentBright>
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

          {/* Real product screenshots as the hero visual */}
          <div className="relative hidden min-h-[30rem] lg:col-span-5 lg:block">
            <div className="absolute right-0 top-8 w-[92%] -rotate-2 overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
              <div className="flex gap-1.5 bg-[#eef0f7] px-3 py-2.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <Image src={videoImg} alt="AI video analytics dashboard built by Gen AI Digital Solutions" placeholder="blur" priority sizes="520px" quality={75} className="h-auto w-full" />
            </div>
            <div className="absolute bottom-0 left-2 w-[38%] rotate-3 overflow-hidden rounded-[1.75rem] border-[6px] border-[#0b0d24] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
              <Image src={hashviewImg} alt="HashView reviews and rewards app screen" placeholder="blur" priority sizes="200px" quality={75} className="h-auto w-full" />
            </div>
            <div className="absolute left-[40%] top-[58%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-navy shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]">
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

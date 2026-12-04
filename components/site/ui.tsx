import Link from "next/link"
import type { ComponentType, ReactNode } from "react"
import { ArrowRight, ChevronRight } from "lucide-react"
import { TrackedLink } from "./tracked-link"

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer",
  size: "px-6 py-3.5 text-[0.95rem] sm:px-7",
  primary:
    "bg-brand text-white shadow-[0_10px_24px_-10px_rgba(217,64,15,0.7)] hover:bg-brand-dark hover:-translate-y-0.5 focus-visible:outline-brand",
  dark: "bg-navy text-white hover:bg-navy-2 hover:-translate-y-0.5 focus-visible:outline-navy",
  light: "bg-white text-navy hover:bg-mist hover:-translate-y-0.5 focus-visible:outline-white",
  outlineLight: "border border-white/25 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-white",
  outline: "border border-line bg-white text-navy hover:border-navy/30 hover:bg-mist focus-visible:outline-navy",
  whatsapp: "bg-whatsapp text-white hover:bg-[#166534] hover:-translate-y-0.5 focus-visible:outline-whatsapp",
}

type Variant = Exclude<keyof typeof btn, "base" | "size">

export function Button({
  href,
  variant = "primary",
  children,
  arrow,
  external,
  event,
  params,
  className = "",
}: {
  href: string
  variant?: Variant
  children: ReactNode
  arrow?: boolean
  external?: boolean
  event?: string
  params?: Record<string, unknown>
  className?: string
}) {
  const cls = `${btn.base} ${btn.size} ${btn[variant]} group ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="size-[1.1em] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </>
  )
  if (event || external) {
    return (
      <TrackedLink href={href} external={external} event={event ?? "link_click"} params={params} className={cls}>
        {inner}
      </TrackedLink>
    )
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Section heading: small pill label + big heavy heading               */
/* ------------------------------------------------------------------ */

export function Eyebrow({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "violet" | "light" }) {
  const tones = {
    brand: "bg-peach text-brand",
    violet: "bg-lilac text-violet",
    light: "bg-white/10 text-white ring-1 ring-white/15",
  }
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ${tones[tone]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "dark",
  id,
  as: Tag = "h2",
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: "center" | "left"
  tone?: "dark" | "light"
  id?: string
  as?: "h1" | "h2"
}) {
  const center = align === "center"
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <Eyebrow tone={tone === "light" ? "light" : "brand"}>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`mt-4 text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
          tone === "light" ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </Tag>
      {center && <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-gradient-to-r from-brand to-amber" aria-hidden="true" />}
      {intro && (
        <p className={`mt-5 text-pretty text-lg leading-relaxed ${tone === "light" ? "text-white/75" : "text-body"}`}>{intro}</p>
      )}
    </div>
  )
}

/** Accent words inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-brand">{children}</span>
}

/** Accent on dark (navy) backgrounds – brighter orange→amber gradient, used for large text only. */
export function AccentBright({ children }: { children: ReactNode }) {
  return <span className="bg-gradient-to-r from-brand-bright to-amber bg-clip-text text-transparent">{children}</span>
}

/* ------------------------------------------------------------------ */
/* Icon tile                                                           */
/* ------------------------------------------------------------------ */

export const tileTones = {
  peach: "bg-peach text-brand",
  lilac: "bg-lilac text-violet",
  sage: "bg-sage text-mint",
  sky: "bg-sky text-[#2e6fd6]",
  butter: "bg-butter text-[#c27803]",
  rose: "bg-[#ffeef3] text-[#d6336c]",
} as const

export type TileTone = keyof typeof tileTones

export function IconTile({ icon: Icon, tone = "peach", size = "md" }: { icon: ComponentType<{ className?: string }>; tone?: TileTone; size?: "sm" | "md" | "lg" }) {
  const s = { sm: "size-10 rounded-xl", md: "size-12 rounded-2xl", lg: "size-14 rounded-2xl" }[size]
  const i = { sm: "size-5", md: "size-6", lg: "size-7" }[size]
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${s} ${tileTones[tone]}`}>
      <Icon className={i} aria-hidden="true" />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Inner-page hero: rounded navy card with breadcrumb                  */
/* ------------------------------------------------------------------ */

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs = [],
  children,
  aside,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: { name: string; href?: string }[]
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-navy px-5 pb-14 pt-10 text-white sm:rounded-[2.25rem] sm:px-10 sm:pb-16 sm:pt-12 lg:px-16 lg:pb-20 lg:pt-14">
        <HeroDecor />
        <div className={`relative grid gap-10 ${aside ? "lg:grid-cols-12 lg:items-center" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
            {crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
                  <li>
                    <Link href="/" className="hover:text-white">
                      Home
                    </Link>
                  </li>
                  {crumbs.map((c) => (
                    <li key={c.name} className="flex items-center gap-1.5">
                      <ChevronRight className="size-3.5" aria-hidden="true" />
                      {c.href ? (
                        <Link href={c.href} className="hover:text-white">
                          {c.name}
                        </Link>
                      ) : (
                        <span aria-current="page" className="text-white/90">
                          {c.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {eyebrow && <Eyebrow tone="light">{eyebrow}</Eyebrow>}
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{intro}</p>}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  )
}

/** Soft shapes for navy cards – brand-coloured blobs, not an animated glow. */
export function HeroDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -right-24 -top-24 size-80 rounded-full bg-violet/25 blur-3xl" />
      <div className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-brand-bright/15 blur-3xl" />
      <svg className="absolute right-6 top-6 hidden h-28 w-28 text-white/10 sm:block" viewBox="0 0 100 100" fill="currentColor">
        {Array.from({ length: 36 }).map((_, i) => (
          <circle key={i} cx={8 + (i % 6) * 16} cy={8 + Math.floor(i / 6) * 16} r="2" />
        ))}
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Checklist                                                           */
/* ------------------------------------------------------------------ */

export function Check({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={tone === "light" ? "text-white/85" : "text-body"}>{children}</span>
    </li>
  )
}

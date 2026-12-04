import { BadgeCheck, MapPin, ShieldCheck, Star } from "lucide-react"
import { SITE, TRUST } from "@/lib/site"

/** GSTIN / Udyam pill for the hero – renders nothing until a real number is set in lib/site.ts. */
export function RegistrationPill() {
  if (TRUST.gstin) {
    return (
      <span className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-navy shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-mint text-white">
          <ShieldCheck className="size-4.5" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-mute">GST registered</span>
          <span className="block text-sm font-extrabold tracking-wide">GSTIN {TRUST.gstin}</span>
        </span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15">
      <MapPin className="size-4 text-brand-bright" aria-hidden="true" />
      {SITE.city}, {SITE.region} · Serving India &amp; worldwide
    </span>
  )
}

/** Google rating chip – only when a real rating is set. */
export function GoogleRatingChip({ className = "" }: { className?: string }) {
  if (!TRUST.googleRating) return null
  const inner = (
    <>
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z" />
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
      </svg>
      <span className="text-sm font-extrabold text-navy">{TRUST.googleRating.toFixed(1)}</span>
      <span className="flex text-amber" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-3.5 fill-current" />
        ))}
      </span>
      {TRUST.googleReviewCount && <span className="text-xs text-mute">({TRUST.googleReviewCount})</span>}
    </>
  )
  const cls = `inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 shadow-[0_10px_30px_-12px_rgba(20,23,58,0.35)] ${className}`
  return TRUST.googleReviewsUrl ? (
    <a href={TRUST.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`Rated ${TRUST.googleRating} on Google`}>
      {inner}
    </a>
  ) : (
    <span className={cls}>{inner}</span>
  )
}

/** Row of small registration badges for stats strips / footer. */
export function RegistrationRow({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const items = [
    TRUST.gstin && `GST registered`,
    TRUST.udyam && `MSME (Udyam) registered`,
    `HQ: ${SITE.city}, ${SITE.region}`,
  ].filter(Boolean) as string[]
  const color = tone === "light" ? "text-white/70" : "text-mute"
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-wider ${color}`}>
      {items.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5">
          <BadgeCheck className="size-4 text-mint" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  )
}

"use client"

import { useEffect, useState, type ComponentType } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react"
import { SITE, trackEvent } from "@/lib/site"
import { indiaLocationLinks, industryLinks, internationalLocationLinks, locationLinks, primaryLinks, serviceLinks } from "./nav-data"

type MenuItem = { name: string; href: string; icon?: ComponentType<{ className?: string }>; tone?: TileTone }
import { IconTile, type TileTone } from "./ui"

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(href + "/")
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/"
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>("services")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
    {/* Fixed header + spacer of the same height, so it always stays at the top while content scrolls under it */}
    <div aria-hidden="true" className="h-[4.75rem] lg:h-[5.5rem]" />
    <header className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_6px_24px_-12px_rgba(20,23,58,0.25)]" : "border-b border-line/60"}`}>
      <div className="mx-auto flex h-[4.75rem] max-w-[88rem] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[5.5rem]">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${SITE.name} – home`}>
          <Image src="/images/gen-ai-logo.png" alt="" width={64} height={64} className="size-12 lg:size-14" priority />
          <span className="leading-none">
            <span className="block text-[1.3rem] font-extrabold tracking-tight text-navy lg:text-[1.45rem]">Gen AI</span>
            <span className="mt-0.5 block text-[0.72rem] font-bold uppercase tracking-[0.18em] text-brand lg:text-[0.78rem]">Digital Solutions</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {primaryLinks.map((l) => {
            const active = isActive(pathname, l.href) && !(l.menu === "industries" && pathname === "/projects")
            const pill = `inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-semibold transition-colors ${
              active ? "bg-brand text-white" : "text-navy/80 hover:bg-mist hover:text-navy"
            }`
            if (!l.menu) {
              return (
                <Link key={l.name} href={l.href} className={pill} aria-current={active ? "page" : undefined}>
                  {l.name}
                </Link>
              )
            }
            return (
              <div key={l.name} className="group relative">
                <Link href={l.href} className={pill}>
                  {l.name}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                </Link>
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <MegaMenu kind={l.menu} />
                </div>
              </div>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE.phoneHref} className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-navy hover:bg-mist 2xl:inline-flex">
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-sage text-mint">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            {SITE.phone}
          </a>
          <Link
            href="/contact#quote"
            onClick={() => trackEvent("cta_click", { location: "header" })}
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(217,64,15,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-flex"
          >
            Free Quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full bg-mist text-navy xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-white px-4 pb-28 pt-3 xl:hidden">
          <ul className="space-y-1">
            {primaryLinks.map((l) => (
              <li key={l.name}>
                {l.menu ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileSection((s) => (s === l.menu ? null : l.menu!))}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-left text-lg font-bold text-navy hover:bg-mist"
                      aria-expanded={mobileSection === l.menu}
                    >
                      {l.name}
                      <ChevronDown className={`size-5 transition-transform ${mobileSection === l.menu ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {mobileSection === l.menu && (
                      <ul className="mb-2 grid gap-1 pl-2">
                        {((l.menu === "services" ? serviceLinks : l.menu === "industries" ? industryLinks : locationLinks) as MenuItem[]).map((s) => (
                          <li key={s.name}>
                            <Link href={s.href} className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-semibold text-body hover:bg-mist hover:text-navy">
                              {s.icon && <IconTile icon={s.icon} tone={s.tone} size="sm" />}
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={l.href}
                    className={`block rounded-xl px-3 py-3.5 text-lg font-bold ${isActive(pathname, l.href) ? "bg-peach text-brand" : "text-navy hover:bg-mist"}`}
                  >
                    {l.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/contact#quote" className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-4 font-bold text-white">
              Get a Free Quote <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-line px-6 py-4 font-bold text-navy">
              <Phone className="size-5" aria-hidden="true" /> {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </header>
    </>
  )
}

function MegaMenu({ kind }: { kind: "services" | "industries" | "locations" }) {
  const card = "rounded-3xl border border-line bg-white p-3 shadow-[0_24px_60px_-20px_rgba(20,23,58,0.3)]"
  if (kind === "services") {
    return (
      <div className={`${card} grid w-[40rem] grid-cols-2 gap-1`}>
        {serviceLinks.map((s) => (
          <Link key={s.name} href={s.href} className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-mist">
            <IconTile icon={s.icon} tone={s.tone} size="sm" />
            <span>
              <span className="block text-sm font-bold text-navy">{s.name}</span>
              <span className="mt-0.5 block text-xs leading-snug text-mute">{s.desc}</span>
            </span>
          </Link>
        ))}
        <Link href="/services" className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-navy-2">
          View all services <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }
  if (kind === "industries") {
    return (
      <div className={`${card} grid w-[30rem] grid-cols-2 gap-1`}>
        {industryLinks.map((s) => (
          <Link key={s.name} href={s.href} className="flex items-center gap-3 rounded-2xl p-3 text-sm font-bold text-navy transition-colors hover:bg-mist">
            <IconTile icon={s.icon} tone={s.tone} size="sm" />
            {s.name}
          </Link>
        ))}
      </div>
    )
  }
  const group = (title: string, links: { name: string; href: string }[]) => (
    <div>
      <p className="px-3 pb-1.5 text-xs font-bold uppercase tracking-wider text-mute">{title}</p>
      {links.map((s) => (
        <Link key={s.name} href={s.href} className="flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-bold text-navy hover:bg-mist">
          {s.name} <ArrowRight className="size-4 text-brand" aria-hidden="true" />
        </Link>
      ))}
    </div>
  )
  return (
    <div className={`${card} w-[34rem] p-4`}>
      <div className="grid grid-cols-2 gap-2">
        {group("India", indiaLocationLinks)}
        {group("International", internationalLocationLinks)}
      </div>
      <Link href="/locations" className="mt-3 flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-navy-2">
        All locations: India &amp; worldwide <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

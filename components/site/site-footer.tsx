import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-float"
import { neCities, serviceLinks } from "./nav-data"
import { RegistrationRow } from "./trust-badges"

const company = [
  { title: "About us", href: "/about" },
  { title: "Portfolio", href: "/projects" },
  { title: "Pricing", href: "/pricing" },
  { title: "Car dealership software", href: "/car-dealerships" },
  { title: "Contact", href: "/contact" },
  { title: "Privacy policy", href: "/privacy-policy" },
  { title: "Terms of use", href: "/terms" },
]

const social = [
  { title: "LinkedIn", href: "https://www.linkedin.com/company/genaidigitalsolustion/" },
  { title: "Instagram", href: "https://www.instagram.com/genai.digital.290/" },
  { title: "Facebook", href: "https://www.facebook.com/profile.php?id=61587441681086" },
]

export function SiteFooter() {
  return (
    <footer className="mt-10 px-3 pb-3 sm:px-4">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-navy text-white sm:rounded-[2.25rem]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-violet/20 blur-3xl" />
        <div className="relative px-5 pb-8 pt-14 sm:px-10 lg:px-16 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white">
                  <Image src="/images/gen-ai-logo.png" alt="" width={36} height={36} className="size-9" />
                </span>
                <span className="leading-none">
                  <span className="block text-lg font-extrabold">Gen AI</span>
                  <span className="block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-brand-bright">Digital Solutions</span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm leading-relaxed text-white/70">
                Websites, mobile apps, custom software and AI solutions for businesses in Northeast India, across India and worldwide.
              </p>
              {/* NAP – keep identical to the Google Business Profile for local SEO */}
              <address className="mt-6 space-y-3 not-italic text-white/85">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand-bright" aria-hidden="true" />
                  <span>
                    {SITE.city}, {SITE.region}, {SITE.country}
                  </span>
                </p>
                <p>
                  <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-white">
                    <Phone className="size-5 text-brand-bright" aria-hidden="true" />
                    {SITE.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all hover:text-white">
                    <Mail className="size-5 shrink-0 text-brand-bright" aria-hidden="true" />
                    {SITE.email}
                  </a>
                </p>
              </address>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white hover:bg-[#166534]"
              >
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
              <FooterCol title="Services" links={serviceLinks.map((s) => ({ title: s.name, href: s.href }))} />
              <FooterCol title="Company" links={company} />
              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">Locations</h2>
                <ul className="mt-5 space-y-3">
                  <li>
                    <Link href="/web-development-company-guwahati" className="text-white/75 hover:text-brand-bright">
                      Web development in Guwahati
                    </Link>
                  </li>
                  <li>
                    <Link href="/northeast-india" className="text-white/75 hover:text-brand-bright">
                      Northeast India
                    </Link>
                  </li>
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-white/55">{neCities.join(" · ")}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6">
            <RegistrationRow tone="light" />
          </div>
          <div className="mt-6 flex flex-col gap-4 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <ul className="flex gap-2">
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="me noopener noreferrer" className="inline-flex rounded-full bg-white/10 px-4 py-2 font-semibold text-white/85 hover:bg-white/20">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { title: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.title}>
            <Link href={l.href} className="text-white/75 hover:text-brand-bright">
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

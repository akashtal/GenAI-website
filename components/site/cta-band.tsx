import type { ReactNode } from "react"
import { Mail, Phone } from "lucide-react"
import { SITE, whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-float"
import { AccentBright, Button, HeroDecor } from "./ui"

export function CtaBand({
  title = (
    <>
      Let&apos;s talk about what <AccentBright>we can build together</AccentBright>
    </>
  ),
  intro = "Tell us about your idea. You'll get a fixed quote within 24 hours. The consultation is free and there's no obligation.",
  location = "cta_band",
}: {
  title?: ReactNode
  intro?: string
  location?: string
}) {
  return (
    <section aria-label="Get a quote" className="px-3 py-14 sm:px-4 lg:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] bg-navy px-6 py-12 text-white sm:rounded-[2.25rem] sm:px-12 lg:px-16 lg:py-16">
        <HeroDecor />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact#quote" arrow event="cta_click" params={{ location }}>
                Get a Free Quote
              </Button>
              <Button href={whatsappLink()} variant="whatsapp" external event="contact_whatsapp" params={{ location }}>
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </Button>
            </div>
          </div>
          <ul className="space-y-3 lg:col-span-4">
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 hover:bg-white/10">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand text-white">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-white/55">Call us</span>
                  <span className="block font-bold">{SITE.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 hover:bg-white/10">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet text-white">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-white/55">Email us</span>
                  <span className="block truncate font-bold">{SITE.email}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { HeroDecor } from "@/components/site/ui"
import { DealershipHeroHeader } from "@/components/dealership-hero-header"
import { SplitScreenBeforeAfter } from "@/components/split-screen-before-after"
import { TyreKickersSection } from "@/components/tyre-kickers-section"
import { InstagramServiceSection } from "@/components/instagram-service-section"
import { OmnichannelSection } from "@/components/omnichannel-section"
import { WhatsAppDemoSection } from "@/components/whatsapp-demo-section"

// The dealership sections are dark-themed product components, so they sit inside one navy card
// between the standard light header and footer.
export default function CarDealershipsPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main className="px-3 pt-3 sm:px-4">
        <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-navy text-white sm:rounded-[2.25rem]">
          <HeroDecor />
          <section className="relative px-4 pb-16 pt-12 md:pt-16">
            <div className="mx-auto max-w-4xl text-center">
              <span className="mb-8 inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20">
                <span className="mr-2 size-2 rounded-full bg-brand-bright" aria-hidden="true" />
                AI sales assistant for car dealerships
              </span>
              <DealershipHeroHeader />
            </div>
          </section>
          <div className="relative">
            <SplitScreenBeforeAfter />
            <TyreKickersSection />
            <WhatsAppDemoSection />
            <InstagramServiceSection />
            <OmnichannelSection />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

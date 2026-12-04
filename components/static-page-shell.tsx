import type { ReactNode } from "react"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { PageHero } from "@/components/site/ui"

// Server-rendered shell for content pages (pricing, legal): same navy hero card as the rest of the
// site, no client-side animation, so all text is in the initial HTML.
export function StaticPageShell({
  crumb,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumb: string
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero crumbs={[{ name: crumb }]} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-4xl">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServicePageTemplate } from "@/components/service-page-template"
import { LOCATION_PAGES, getLocation } from "@/lib/locations-data"
import { SITE } from "@/lib/site"

export function generateStaticParams() {
  return LOCATION_PAGES.map((l) => ({ slug: l.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getLocation(params.slug)
  if (!page) return {}
  const path = `/locations/${page.slug}`
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${page.metaTitle} | ${SITE.name}`, description: page.metaDescription },
  }
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const page = getLocation(params.slug)
  if (!page) notFound()
  const url = `${SITE.url}/locations/${page.slug}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: "Web, app and software development",
        description: page.summary,
        url,
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: page.area.names.map((name) => ({ "@type": page.area.type, name })),
        ...(page.priceFrom && {
          offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: page.priceFrom.amount, priceCurrency: "INR" } },
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE.url}/locations` },
          { "@type": "ListItem", position: 3, name: page.shortName, item: url },
        ],
      },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicePageTemplate service={page} crumbs={[{ name: "Locations", href: "/locations" }, { name: page.shortName }]} />
    </>
  )
}

// Single source of truth for business contact details (NAP) used across the site,
// structured data, and CTAs. Keep these consistent with the Google Business Profile.
export const SITE = {
  name: "Gen AI Digital Solutions",
  url: "https://genaidigitalsolution.com",
  email: "info@genaidigitalsolution.com",
  phone: "+91 93653 39460",
  phoneHref: "tel:+919365339460",
  phoneAlternate: "+91 91811 88734",
  phoneAlternateHref: "tel:+919181188734",
  whatsappNumber: "919181188734",
  streetAddress: "No. 1, Rajgarh, Bylane 7, Kkoch Lane",
  locality: "Sarania Hills",
  city: "Guwahati",
  region: "Assam",
  postalCode: "781003",
  country: "India",
} as const

/** One-line postal address, used in the footer, contact page and structured data. */
export const FULL_ADDRESS = `${SITE.streetAddress}, ${SITE.locality}, ${SITE.city}, ${SITE.region} ${SITE.postalCode}`
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${FULL_ADDRESS}, ${SITE.country}`)}`

// Trust badges shown in the hero and footer. Each badge only renders when its value is filled in,
// so the site never shows a made-up registration number or rating. Fill these from real documents.
export const TRUST: {
  gstin: string | null
  udyam: string | null
  googleRating: number | null
  googleReviewCount: number | null
  googleReviewsUrl: string | null
} = {
  gstin: null, // e.g. "18ABCDE1234F1Z5"
  udyam: null, // e.g. "UDYAM-AS-03-0000000"
  googleRating: null, // e.g. 4.9
  googleReviewCount: null, // e.g. 27
  googleReviewsUrl: null, // link to the Google Business Profile reviews
}

export function whatsappLink(message = "Hi! I found you on your website and I'd like a quote for a project.") {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

// Fire a GA4 / GTM conversion event (no-op if analytics hasn't loaded).
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params)
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: name, ...params })
  }
}

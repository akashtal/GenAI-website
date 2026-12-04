"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2, CheckCircle } from "lucide-react"
import { toast } from "sonner"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { AccentBright, Eyebrow, IconTile, PageHero, type TileTone } from "@/components/site/ui"
import { FULL_ADDRESS, MAPS_URL, SITE, trackEvent, whatsappLink } from "@/lib/site"
import { TypingText } from "@/components/site/typing-text"
import { WhatsAppIcon } from "@/components/whatsapp-float"

const cardTones: TileTone[] = ["sage", "peach", "lilac", "sky", "butter"]
const field =
  "h-12 w-full rounded-xl bg-mist px-4 text-ink ring-1 ring-line placeholder:text-mute focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/50 disabled:opacity-50"
const label = "mb-2 block text-sm font-bold text-navy"

const contactInfo = [
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: SITE.phoneAlternate,
    description: "Fastest reply – tap to chat",
    href: whatsappLink() as string | undefined,
    event: "contact_whatsapp",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: SITE.phone,
    description: "Mon–Fri, 9am – 6pm IST",
    href: SITE.phoneHref as string | undefined,
    event: "contact_call",
  },
  {
    icon: Phone,
    title: "Call Us",
    details: SITE.phoneAlternate,
    description: "Alternate number",
    href: SITE.phoneAlternateHref as string | undefined,
    event: "contact_call",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: SITE.email,
    description: "We reply within 24 hours",
    href: `mailto:${SITE.email}` as string | undefined,
    event: "contact_email",
  },
  {
    icon: MapPin,
    title: "Headquarters",
    details: FULL_ADDRESS,
    description: "Open in Google Maps · serving India & worldwide",
    href: MAPS_URL as string | undefined,
    event: "contact_directions",
  },
]

const faqs = [
  {
    question: "What services do you offer?",
    answer: "We offer comprehensive digital solutions including software development, mobile app development, digital marketing, UI/UX design, cloud services, and cybersecurity consulting.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on scope and complexity. A simple website might take 4-6 weeks, while a complex mobile app could take 3-6 months. We'll provide a detailed timeline during our initial consultation.",
  },
  {
    question: "What is your pricing model?",
    answer: "We offer flexible pricing models including fixed-price projects, time and materials, and retainer agreements. The best model depends on your project requirements and preferences.",
  },
  {
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer various support and maintenance packages to ensure your digital products continue to perform optimally after launch. This includes bug fixes, updates, and feature enhancements.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Absolutely! We can work as an extension of your team, providing additional expertise and resources. We're experienced in collaborating with in-house developers, designers, and product teams.",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
    website: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, source: "contact-page" }),
      })

      const data = await response.json()

      if (response.ok) {
        setIsSubmitted(true)
        trackEvent("generate_lead", { form: "contact_page", service: formData.service, budget: formData.budget })
        toast.success(data.message || 'Message sent successfully!')
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          budget: "",
          message: "",
          website: "",
        })
      } else {
        toast.error(data.error || 'Failed to send message. Please try again.')
      }
    } catch {
      toast.error('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero
          crumbs={[{ name: "Contact" }]}
          eyebrow="Get in touch"
          title={
            <>
              Let&apos;s build <AccentBright>something great</AccentBright>
              <span className="mt-3 block text-[0.6em] leading-tight tracking-[-0.02em] text-white">{" "}for your business in <TypingText /></span>
            </>
          }
          intro="Tell us about your project and get a free, fixed quote within 24 hours, or message us on WhatsApp for a faster reply."
          aside={
            <ul className="space-y-2.5 rounded-3xl bg-white p-4 text-navy sm:p-5">
              {contactInfo.map((info, i) => {
                const inner = (
                  <>
                    <IconTile icon={info.icon} tone={cardTones[i % cardTones.length]} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold uppercase tracking-wider text-mute">{info.title}</span>
                      <span className="block break-words font-extrabold">{info.details}</span>
                      <span className="block text-xs text-mute">{info.description}</span>
                    </span>
                  </>
                )
                return (
                  <li key={i}>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        onClick={() => info.event && trackEvent(info.event, { location: "contact_cards" })}
                        className="flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-mist"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 p-2.5">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          }
        />

        <section className="px-4 py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(20,23,58,0.45)] ring-1 ring-line sm:p-9 lg:col-span-7">
              <Eyebrow>Free quote</Eyebrow>
              <h2 id="quote" className="mt-4 scroll-mt-28 text-3xl font-extrabold tracking-tight text-navy">
                Get a free quote
              </h2>
              <p className="mt-2 text-body">Takes 1 minute. We reply within 24 hours with a cost estimate and next steps.</p>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center" role="status">
                  <span className="inline-flex size-16 items-center justify-center rounded-full bg-sage text-mint">
                    <CheckCircle className="size-8" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold text-navy">Message sent!</h3>
                  <p className="mt-2 text-body">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={label}>Full name *</label>
                      <input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" className={field} required disabled={isSubmitting} />
                    </div>
                    <div>
                      <label htmlFor="email" className={label}>Email address *</label>
                      <input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@business.com" className={field} required disabled={isSubmitting} />
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="+91 98xxx xxxxx" className={field} disabled={isSubmitting} />
                    </div>
                    <div>
                      <label htmlFor="company" className={label}>Company</label>
                      <input id="company" name="company" autoComplete="organization" value={formData.company} onChange={handleChange} placeholder="Your company" className={field} disabled={isSubmitting} />
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="service" className={label}>Service interested in</label>
                      <select id="service" name="service" value={formData.service} onChange={handleChange} className={field} disabled={isSubmitting}>
                        <option value="">Select a service</option>
                        <option value="Website">Website / E-commerce</option>
                        <option value="Mobile app">Mobile App (Android / iOS)</option>
                        <option value="Custom software">Custom Software</option>
                        <option value="CRM / ERP">CRM / ERP System</option>
                        <option value="AI chatbot / automation">AI Chatbot / Automation</option>
                        <option value="Digital marketing / SEO">Digital Marketing / SEO</option>
                        <option value="Other">Other / Not sure</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="budget" className={label}>Estimated budget</label>
                      <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={field} disabled={isSubmitting}>
                        <option value="">Select budget range</option>
                        <option value="Under ₹50,000">Under ₹50,000</option>
                        <option value="₹50,000 – ₹1.5 lakh">₹50,000 – ₹1.5 lakh</option>
                        <option value="₹1.5 – ₹5 lakh">₹1.5 – ₹5 lakh</option>
                        <option value="₹5 lakh+">₹5 lakh+</option>
                        <option value="International (USD/GBP)">International project (USD / GBP)</option>
                        <option value="Not sure yet">Not sure yet – advise me</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className={label}>What do you want to build? *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, goals and timeline..."
                      rows={5}
                      className={`${field} h-auto resize-none py-3`}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <input type="text" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-lg font-extrabold text-white shadow-[0_14px_30px_-12px_rgba(217,64,15,0.7)] transition-colors hover:bg-brand-dark disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending...
                      </>
                    ) : (
                      <>
                        Send message <Send className="size-5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* FAQ + quick contact */}
            <div id="faq" className="scroll-mt-28 lg:col-span-5">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy">Frequently asked questions</h2>
              <div className="mt-6 space-y-3">
                {faqs.map((faq, index) => (
                  <details key={index} open={index === 0} className="group rounded-2xl bg-white ring-1 ring-line open:ring-brand/30 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                      <h3 className="text-left font-extrabold text-navy">{faq.question}</h3>
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-colors group-open:rotate-45 group-open:bg-brand group-open:text-white" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-body">{faq.answer}</p>
                  </details>
                ))}
              </div>

              <div className="mt-6 rounded-3xl bg-navy p-6 text-white">
                <div className="flex items-center gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10">
                    <MessageSquare className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-extrabold">Prefer a quick chat?</h3>
                    <p className="text-sm text-white/70">Message or call us. We usually reply within the hour.</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={whatsappLink("Hi! I'd like to book a quick call about a project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("contact_whatsapp", { location: "contact_quick_chat" })}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp font-bold text-white hover:bg-[#166534]"
                  >
                    <WhatsAppIcon className="size-5" /> WhatsApp
                  </a>
                  <a
                    href={SITE.phoneHref}
                    onClick={() => trackEvent("contact_call", { location: "contact_quick_chat" })}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white font-bold text-navy hover:bg-mist"
                  >
                    <Phone className="size-4" aria-hidden="true" /> Call now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

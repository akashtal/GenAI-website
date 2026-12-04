// Rule-based brain for the site chat widget. No AI/API cost: it matches keywords against a small
// knowledge base and runs a short lead-capture flow. To switch to an AI model later, replace
// `botReply` with a call to an /api/chat route – the widget only depends on this function's shape.

import { SITE } from "@/lib/site"

export type Chip = { label: string; value: string }
export type BotMessage = { text: string; chips?: Chip[]; link?: { label: string; href: string } }

export type Stage = "idle" | "budget" | "name" | "phone" | "done"
export type ChatState = { stage: Stage; service?: string; budget?: string; name?: string; phone?: string }

export const SERVICES: Chip[] = [
  { label: "Website", value: "Website" },
  { label: "Mobile app", value: "Mobile app" },
  { label: "Custom software / CRM", value: "Custom software / CRM" },
  { label: "AI chatbot", value: "AI chatbot" },
  { label: "SEO & marketing", value: "SEO & marketing" },
]

const BUDGETS: Chip[] = [
  { label: "Under ₹25k", value: "Under ₹25,000" },
  { label: "₹25k – ₹1L", value: "₹25,000 – ₹1,00,000" },
  { label: "₹1L – ₹5L", value: "₹1,00,000 – ₹5,00,000" },
  { label: "₹5L+", value: "₹5,00,000+" },
  { label: "Not sure yet", value: "Not sure yet" },
]

export const GREETING: BotMessage[] = [
  { text: `Hi there 👋 Welcome to ${SITE.name}.` },
  {
    text: "I can tell you about prices and timelines, or get you a free quote in 24 hours. What are you looking to build?",
    chips: [...SERVICES, { label: "Ask a question", value: "__question" }],
  },
]

const KB: { test: RegExp; answer: string }[] = [
  {
    test: /\b(price|cost|charge|rate|budget|how much|fee|quote|₹|rs\.?|inr)\b/i,
    answer:
      "Rough guide: a business website is ₹15,000–₹50,000, an e-commerce store or web app from ₹50,000, a mobile app ₹50,000–₹1,50,000 (₹2L+ with payments and a custom backend). You always get a fixed quote in writing before we start.",
  },
  {
    test: /\b(time|long|days?|weeks?|months?|deadline|deliver|fast|quick)\b/i,
    answer:
      "Typical timelines: website 1–2 weeks, e-commerce or web app 3–6 weeks, mobile app 4–8 weeks for a first version, CRM/ERP 6 weeks to 6 months depending on modules. You get a live demo link every week.",
  },
  {
    test: /\b(where|location|located|office|address|guwahati|assam|visit|meet)\b/i,
    answer: `We're based in ${SITE.city}, ${SITE.region}, and work with clients across India and abroad (UK, UAE, USA). Happy to meet in person in Guwahati or on a video call.`,
  },
  {
    test: /\b(seo|google|rank|traffic|marketing|ads|leads?)\b/i,
    answer:
      "We do technical SEO, Google Business Profile set-up, local SEO pages and content so you show up on Google, Maps and AI search like ChatGPT. Every site we build is SEO-ready from day one.",
  },
  {
    test: /\b(app|android|ios|iphone|play ?store|mobile)\b/i,
    answer: "We build Android and iOS apps from one codebase (React Native / Flutter): booking, delivery, loyalty, B2B ordering and more, including the admin panel.",
  },
  {
    test: /\b(ai|chatbot|bot|automation|gpt|whatsapp bot|claude)\b/i,
    answer: "We build WhatsApp and website chatbots that answer customers 24/7, qualify leads and book appointments, plus AI automations for repetitive office work.",
  },
  {
    test: /\b(crm|erp|inventory|billing|software|dashboard|portal|school|hospital)\b/i,
    answer: "We build custom software: CRM, ERP, inventory, billing, school and clinic systems, and dashboards built around how your business actually works.",
  },
  {
    test: /\b(website|site|web|landing|wordpress|e-?commerce|store|shop)\b/i,
    answer: "We build fast, mobile-first business websites and online stores (Next.js or WordPress) that are SEO-ready and designed to bring enquiries.",
  },
  {
    test: /\b(support|maintenance|after|update|hosting|domain)\b/i,
    answer: "Yes, we stay on after launch: fixes, updates, hosting and domain help, and monthly maintenance plans if you want them.",
  },
  {
    test: /\b(own|source code|code)\b/i,
    answer: "You own 100% of the code, accounts and data. No lock-in.",
  },
]

const HUMAN = /\b(human|person|call|phone|talk|speak|whatsapp|contact|number|email)\b/i
const GREET = /^(hi|hello|hey|namaste|hii+|good (morning|afternoon|evening))\b/i

function guessService(text: string): string | undefined {
  const t = text.toLowerCase()
  if (/\b(app|android|ios|mobile)\b/.test(t)) return "Mobile app"
  if (/\b(ai|chatbot|bot|automation)\b/.test(t)) return "AI chatbot"
  if (/\b(crm|erp|software|inventory|billing|dashboard|portal)\b/.test(t)) return "Custom software / CRM"
  if (/\b(seo|marketing|ads|google ranking)\b/.test(t)) return "SEO & marketing"
  if (/\b(website|site|web|store|shop|e-?commerce)\b/.test(t)) return "Website"
  return undefined
}

const QUOTE_CHIPS: Chip[] = [
  { label: "Get a free quote", value: "__quote" },
  { label: "Ask something else", value: "__question" },
]

export function botReply(input: string, state: ChatState): { messages: BotMessage[]; state: ChatState; submit?: boolean } {
  const text = input.trim()

  // Lead-capture steps
  if (state.stage === "budget") {
    return {
      state: { ...state, budget: text, stage: "name" },
      messages: [{ text: "Great. What's your name?" }],
    }
  }
  if (state.stage === "name") {
    if (text.length < 2) return { state, messages: [{ text: "Could you type your name, please?" }] }
    return {
      state: { ...state, name: text.slice(0, 100), stage: "phone" },
      messages: [{ text: `Thanks, ${text.split(" ")[0]}! What's your phone or WhatsApp number? We'll send your quote there.` }],
    }
  }
  if (state.stage === "phone") {
    if (text.replace(/\D/g, "").length < 7) {
      return { state, messages: [{ text: "That doesn't look like a phone number. Please type it with the country code if you're outside India, e.g. +91 98xxxxxxx." }] }
    }
    return {
      state: { ...state, phone: text.slice(0, 25), stage: "done" },
      submit: true,
      messages: [],
    }
  }

  // Control chips
  if (text === "__question") return { state: { stage: "idle" }, messages: [{ text: "Sure, type your question below. For example: “How much does an app cost?”" }] }
  if (text === "__quote") {
    return {
      state: { ...state, stage: state.service ? "budget" : "idle" },
      messages: state.service
        ? [{ text: `Let's get you a quote for: ${state.service}. Roughly what budget do you have in mind?`, chips: BUDGETS }]
        : [{ text: "What would you like us to build?", chips: SERVICES }],
    }
  }

  // Service chosen (chip or free text naming a service)
  const chosen = SERVICES.find((s) => s.value === text)?.value
  if (chosen) {
    const kb = KB.find((k) => k.test.test(chosen))
    return {
      state: { ...state, service: chosen, stage: "budget" },
      messages: [
        ...(kb ? [{ text: kb.answer }] : []),
        { text: "Roughly what budget do you have in mind? (It helps us suggest the right option.)", chips: BUDGETS },
      ],
    }
  }

  if (GREET.test(text)) {
    return { state, messages: [{ text: "Hello! 😊 What can I help you with today?", chips: SERVICES }] }
  }

  if (HUMAN.test(text)) {
    return {
      state,
      messages: [
        { text: `You can reach the team directly at ${SITE.phone} or ${SITE.email}. The fastest way is WhatsApp:` },
        { text: "Or leave your details here and we'll call you back.", chips: QUOTE_CHIPS, link: { label: "Chat on WhatsApp", href: "__whatsapp" } },
      ],
    }
  }

  const hit = KB.find((k) => k.test.test(text))
  const svc = guessService(text)
  if (hit) {
    return {
      state: { ...state, service: state.service ?? svc },
      messages: [{ text: hit.answer, chips: QUOTE_CHIPS }],
    }
  }

  return {
    state: { ...state, service: state.service ?? svc },
    messages: [
      {
        text: "Good question, and one the team can answer better than me. Leave your number and a developer will get back to you within 24 hours, or message us on WhatsApp.",
        chips: QUOTE_CHIPS,
        link: { label: "Chat on WhatsApp", href: "__whatsapp" },
      },
    ],
  }
}

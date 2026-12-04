// Location landing pages (/locations/[slug]). Each page has content specific to that market –
// time-zone overlap, currency, data-protection law, payments – so they are genuinely useful pages,
// not copy-pasted "city + keyword" doorway pages. We have ONE office (Guwahati HQ); every page says
// that plainly and describes remote delivery. Never claim local offices or invent client names here.
import type { ServiceData } from "./services-data"

export type LocationPage = ServiceData & {
  /** schema.org areaServed */
  area: { type: "Country" | "State" | "City" | "Place"; names: string[] }
  /** shown on the /locations hub card */
  cardTitle: string
  cardBlurb: string
  group: "india" | "international"
}

export const INDIA_CITIES = [
  "Delhi NCR",
  "Mumbai",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Kochi",
  "Indore",
  "Bhubaneswar",
  "Patna",
  "Guwahati",
]

const india: LocationPage = {
  slug: "india",
  group: "india",
  cardTitle: "All of India",
  cardBlurb: "Remote delivery to every state, from metros to Tier-2 and Tier-3 cities.",
  area: { type: "Country", names: ["India"] },
  legacyPaths: [],
  name: "Web & App Development Company in India",
  shortName: "India",
  icon: "globe",
  metaTitle: "Web & App Development Company in India",
  metaDescription:
    "Websites, Android & iOS apps, CRM/ERP and AI chatbots for businesses across India: Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata and more. Fixed quotes.",
  keywords: [],
  badge: "Serving businesses in every Indian state",
  headline: "Web, app & software development",
  headlineAccent: "for businesses across India",
  subheadline:
    "From Delhi NCR and Mumbai to Jaipur, Kochi and Guwahati, we design, build and support websites, apps and business software for Indian companies, delivered remotely with weekly demos.",
  summary:
    "Gen AI Digital Solutions is an Indian software development company, headquartered in Guwahati, Assam, that builds websites, e-commerce stores, Android & iOS apps, CRM/ERP systems and AI chatbots for businesses in every Indian state. Projects run remotely over WhatsApp, phone and video calls with a live demo link every week. Business websites start from ₹15,000 and every project gets a fixed quote in writing.",
  description:
    "Most of our Indian clients never need to meet us in person. A short call to understand the business, a written fixed quote, then weekly demo links so you can see and test progress from your phone. We build for how Indian customers actually buy: Google search and Maps, WhatsApp enquiries, UPI payments, GST invoices and mobile data that is not always fast. Whether you are a D2C brand in Mumbai, a SaaS startup in Bengaluru, a manufacturer in Gujarat or a coaching institute in Patna, you get the same senior team and the same transparent pricing.",
  featuresTitle: "How we work with businesses across India",
  features: [
    { title: "Delhi NCR", description: "Websites, portals and apps for service companies, exporters, clinics and startups in Delhi, Gurugram, Noida and Faridabad." },
    { title: "Mumbai & Pune", description: "D2C e-commerce, fintech-style dashboards and B2B ordering apps for brands, distributors and SMEs in Maharashtra." },
    { title: "Bengaluru & Hyderabad", description: "MVPs, SaaS platforms, admin panels and AI features for startups that need to ship fast without a big in-house team." },
    { title: "Chennai & Kochi", description: "Business software, booking systems and websites for manufacturers, healthcare, education and hospitality in South India." },
    { title: "Kolkata & East India", description: "E-commerce, ERP and websites for traders, wholesalers, schools and service businesses in West Bengal, Odisha and Bihar." },
    { title: "Gujarat & Rajasthan", description: "Inventory, billing and dealer-ordering software for manufacturers and wholesalers, plus tourism and hotel websites." },
    { title: "Tier-2 & Tier-3 cities", description: "Affordable, fast websites and WhatsApp-first enquiry flows for local businesses in Lucknow, Indore, Chandigarh and beyond." },
    { title: "Northeast India", description: "Our home region: a team in Guwahati serving all eight Northeast states, with in-person meetings available." },
    { title: "India-ready by default", description: "UPI, Razorpay and COD payments, GST invoices, Shiprocket/Delhivery shipping, Tally and WhatsApp integrations." },
  ],
  benefits: [
    "One team for websites, apps, software and AI, anywhere in India",
    "Fixed quote in writing before work starts",
    "Business websites from ₹15,000; apps from around ₹50,000",
    "Weekly demo links you can open on your phone",
    "UPI, Razorpay, GST invoicing and WhatsApp built in",
    "Hindi and English support",
    "You own the code, design and content",
    "Support, hosting and improvements after launch",
  ],
  faqs: [
    {
      question: "Do you work with businesses outside Assam?",
      answer:
        "Yes. We work with businesses in every Indian state. Our only office is in Guwahati, Assam; projects elsewhere run remotely over WhatsApp, phone and video calls, with a live demo link every week.",
    },
    {
      question: "Do you have offices in Delhi, Mumbai or Bengaluru?",
      answer:
        "No. Our headquarters in Guwahati is our only office. Clients in other cities work with us remotely, which keeps our costs (and your price) lower without slowing projects down.",
    },
    {
      question: "How much does a website or app cost in India?",
      answer:
        "A business website typically costs ₹15,000–₹50,000, e-commerce stores and web apps start from ₹50,000, and a simple Android & iOS app costs ₹50,000–₹1,50,000. See our pricing page for full details; you always get a fixed quote first.",
    },
    {
      question: "How do payments and invoices work?",
      answer:
        "Projects are invoiced in Indian rupees with GST, usually split into milestones (for example, an advance, a payment at the design sign-off and the balance at launch). We accept bank transfer and UPI.",
    },
    {
      question: "Which languages do you support?",
      answer:
        "We work in English and Hindi, and can build websites and apps with Hindi or other Indian-language content when you supply or approve the translations.",
    },
  ],
  ctaTitle: "Building something for your business in India?",
  ctaDescription: "Tell us what you need. You'll get a fixed quote within 24 hours, wherever you are in India.",
  priceFrom: { amount: 15000, currency: "INR", note: "Business websites from ₹15,000" },
}

const uk: LocationPage = {
  slug: "united-kingdom",
  group: "international",
  cardTitle: "United Kingdom",
  cardBlurb: "UK GDPR-aware builds, GBP quotes and a full UK-morning overlap.",
  area: { type: "Country", names: ["United Kingdom"] },
  legacyPaths: [],
  name: "Offshore Web & App Development for UK Businesses",
  shortName: "United Kingdom",
  icon: "globe",
  metaTitle: "Offshore Web & App Development for UK Businesses",
  metaDescription:
    "An Indian development team for UK companies: websites, apps, SaaS and AI chatbots, quoted in GBP, built with UK GDPR in mind, with working hours that overlap UK mornings.",
  keywords: [],
  badge: "For UK businesses · Quoted in GBP",
  headline: "Your offshore development team",
  headlineAccent: "for UK businesses",
  subheadline:
    "Websites, web apps, mobile apps and AI automation for UK startups, agencies and SMEs, built by a senior team in India at a fraction of London rates.",
  summary:
    "Gen AI Digital Solutions is an Indian software company (HQ: Guwahati, Assam) that works remotely with UK businesses to build websites, web and mobile apps, SaaS platforms and AI chatbots. Projects are quoted in GBP, built with UK GDPR and cookie-consent requirements in mind, and run on working hours that overlap the UK morning and early afternoon.",
  description:
    "India is 4.5 hours ahead of the UK in summer and 5.5 hours in winter, so your morning is our afternoon: questions you send at breakfast are usually answered the same day, and work continues while you sleep. We are used to working with UK founders and agencies through Slack, email and video calls, writing clear weekly updates and sharing demo links instead of long reports. You get a fixed scope and price up front, invoices in GBP, and full ownership of the code.",
  featuresTitle: "What UK companies hire us for",
  features: [
    { title: "MVPs for startups", description: "Validate an idea quickly with a lean web or mobile MVP, built so it can grow into the real product." },
    { title: "White-label for agencies", description: "Extra development capacity for UK design and marketing agencies, under your brand and your process." },
    { title: "SaaS platforms", description: "Multi-tenant web apps with subscriptions (Stripe), dashboards, roles and integrations." },
    { title: "E-commerce", description: "Shopify, WooCommerce or custom stores with Stripe, PayPal and Klarna, VAT-inclusive pricing and Royal Mail/DPD shipping integrations." },
    { title: "Business websites", description: "Fast, accessible (WCAG) marketing sites with a CMS your team can update." },
    { title: "AI chatbots & automation", description: "Website and WhatsApp assistants trained on your content, plus workflow automation that saves staff hours." },
    { title: "UK GDPR-aware builds", description: "Cookie consent, privacy notices, data minimisation and EU/UK hosting options built in from the start." },
    { title: "Maintenance & support", description: "Monthly retainers for updates, fixes, hosting and small improvements." },
    { title: "Overlapping hours", description: "Live availability during the UK morning and early afternoon, plus async updates every day." },
  ],
  benefits: [
    "Senior engineers at a fraction of UK agency rates",
    "Quotes and invoices in GBP",
    "Hours overlap the UK morning and early afternoon",
    "UK GDPR, cookie consent and accessibility considered from day one",
    "Fixed scope and price before work starts",
    "Weekly demos and clear written updates",
    "NDA on request; you own all code and IP",
    "Comfortable with Slack, Jira, Notion and GitHub",
  ],
  faqs: [
    {
      question: "Do you have an office in the UK?",
      answer:
        "No. We are an Indian company headquartered in Guwahati, Assam, and work with UK clients fully remotely over video calls, Slack and email.",
    },
    {
      question: "How do time zones work with a UK client?",
      answer:
        "India is 4.5 hours ahead of the UK in British Summer Time and 5.5 hours ahead in winter. That gives several hours of live overlap during your morning and early afternoon, with progress continuing outside your working day.",
    },
    {
      question: "Do you quote and invoice in pounds?",
      answer:
        "Yes. UK projects are quoted in GBP after a free discovery call, with a fixed scope and price in writing before any work starts. Payment is usually split into milestones.",
    },
    {
      question: "Can you build to UK GDPR requirements?",
      answer:
        "We build with UK GDPR in mind: cookie consent, privacy notices, minimal data collection and UK/EU hosting where needed. Your own legal adviser should still review your policies.",
    },
    {
      question: "Will you sign an NDA, and who owns the code?",
      answer: "Yes, we sign an NDA on request. Once the project is paid for, you own the code, design and content outright.",
    },
  ],
  ctaTitle: "Planning a project for your UK business?",
  ctaDescription: "Book a free call at a time that suits UK hours. You'll get a fixed GBP quote within 24 hours of it.",
}

const us: LocationPage = {
  slug: "united-states",
  group: "international",
  cardTitle: "United States",
  cardBlurb: "USD quotes, async-first workflow and overlap with US mornings.",
  area: { type: "Country", names: ["United States"] },
  legacyPaths: [],
  name: "Offshore Software Development for US Companies",
  shortName: "United States",
  icon: "globe",
  metaTitle: "Offshore Web & App Development for US Companies",
  metaDescription:
    "A senior Indian development team for US startups and SMBs: web apps, mobile apps, SaaS and AI. USD quotes, async-first workflow, overlap with US mornings.",
  keywords: [],
  badge: "For US companies · Quoted in USD",
  headline: "Ship your product faster",
  headlineAccent: "with an offshore team in India",
  subheadline:
    "Web apps, mobile apps, SaaS platforms and AI features for US startups and small businesses, with senior engineers, clear communication and USD pricing.",
  summary:
    "Gen AI Digital Solutions is an Indian software development company (HQ: Guwahati, Assam) that works remotely with US startups and businesses to build web apps, Android & iOS apps, SaaS platforms and AI features. Projects are quoted in USD with a fixed scope, run async-first with daily written updates, and include live calls during the US morning.",
  description:
    "India is 9.5 to 12.5 hours ahead of the US depending on the coast and season, which works in your favour: you hand over feedback at the end of your day and wake up to progress. We keep that loop tight with daily written updates, a weekly demo link and live calls in your morning (our evening). Our stack, Next.js, React Native, Node.js and modern AI APIs, is what US teams already use, so handing the code to an in-house team later is straightforward.",
  featuresTitle: "What US companies hire us for",
  features: [
    { title: "MVPs & prototypes", description: "Go from idea to a working product you can show investors and early users, quickly and on a fixed budget." },
    { title: "SaaS development", description: "Subscriptions with Stripe, multi-tenant accounts, admin dashboards, analytics and integrations." },
    { title: "Mobile apps", description: "Android & iOS from one React Native or Flutter codebase, published to both app stores." },
    { title: "AI features", description: "Chatbots, document search (RAG), summarisation and workflow automation using GPT, Claude and Gemini APIs." },
    { title: "Staff augmentation", description: "Add experienced developers to your existing team, working in your repo, sprints and tools." },
    { title: "Accessibility & performance", description: "WCAG-focused, fast-loading builds, which matter for US users and ADA-related risk." },
    { title: "E-commerce", description: "Shopify and custom stores with Stripe, PayPal and US shipping and tax tools." },
    { title: "Internal tools", description: "Dashboards, portals and automations that replace spreadsheets and manual work." },
    { title: "Long-term support", description: "Retainers for maintenance, monitoring and continuous improvement after launch." },
  ],
  benefits: [
    "Senior engineers at a fraction of US rates",
    "Quotes and invoices in USD",
    "Async-first: daily written updates, weekly demos",
    "Live calls during the US morning",
    "Modern stack your future in-house team will know",
    "Fixed scope and price before work starts",
    "NDA on request; you own all code and IP",
    "Comfortable with Slack, Linear, Jira and GitHub",
  ],
  faqs: [
    {
      question: "Do you have an office in the US?",
      answer:
        "No. We are an Indian company headquartered in Guwahati, Assam, and work with US clients fully remotely.",
    },
    {
      question: "How do you handle the time difference?",
      answer:
        "We work async-first: you get a written update every day and a demo link every week. For live discussion we schedule calls in your morning, which is our evening, so there is always a daily overlap.",
    },
    {
      question: "Do you quote in US dollars?",
      answer:
        "Yes. US projects are quoted in USD after a free discovery call, with a fixed scope and price in writing. Payment is usually split into milestones; international transfers and common payment platforms are supported.",
    },
    {
      question: "Can you join our existing team and codebase?",
      answer:
        "Yes. Our developers can work in your repository, follow your code review process and join your sprint ceremonies, or we can own a whole feature or product end to end.",
    },
    {
      question: "Will you sign an NDA, and who owns the code?",
      answer: "Yes, we sign an NDA on request, and once the project is paid for you own all code, designs and IP.",
    },
  ],
  ctaTitle: "Building a product for the US market?",
  ctaDescription: "Book a free call in your morning. You'll get a fixed USD quote within 24 hours of it.",
}

const uae: LocationPage = {
  slug: "uae",
  group: "international",
  cardTitle: "UAE & Middle East",
  cardBlurb: "Almost the same working day, Arabic/RTL support and AED or USD quotes.",
  area: { type: "Country", names: ["United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Bahrain", "Kuwait"] },
  legacyPaths: [],
  name: "Web & App Development for UAE & Middle East Businesses",
  shortName: "UAE & Middle East",
  icon: "globe",
  metaTitle: "Web & App Development for UAE & Middle East Businesses",
  metaDescription:
    "Websites, mobile apps, e-commerce and business software for companies in Dubai, Abu Dhabi and the GCC, from an Indian team just 1.5 hours ahead. Arabic/RTL support.",
  keywords: [],
  badge: "For Dubai, Abu Dhabi & the GCC",
  headline: "A development team on almost",
  headlineAccent: "the same working day as Dubai",
  subheadline:
    "Websites, e-commerce, mobile apps and business software for companies in the UAE, Saudi Arabia, Qatar, Oman and the wider GCC, with English and Arabic (RTL) support.",
  summary:
    "Gen AI Digital Solutions is an Indian software company (HQ: Guwahati, Assam) that builds websites, e-commerce stores, mobile apps, CRM/ERP systems and AI chatbots for businesses in the UAE and the GCC. India is only 1.5 hours ahead of the UAE, so our working days almost fully overlap; we support bilingual English–Arabic (RTL) interfaces and quote in AED or USD.",
  description:
    "Because India and the Gulf share almost the same working hours, working with us feels like working with a local team: same-day replies, calls during your normal day and WhatsApp for quick questions. We build bilingual English–Arabic websites and apps with proper right-to-left layouts, integrate regional payment providers alongside Stripe, and design for how customers in the region buy, on mobile, through WhatsApp and Instagram, and with cash on delivery still common.",
  featuresTitle: "What GCC businesses hire us for",
  features: [
    { title: "Bilingual websites", description: "English and Arabic sites with correct right-to-left layouts, fonts and language switching." },
    { title: "E-commerce", description: "Online stores with card, Apple Pay and COD, regional payment gateways, VAT invoicing and delivery partner integrations." },
    { title: "Mobile apps", description: "Booking, delivery, loyalty and service apps for Android & iOS from one codebase." },
    { title: "Real estate & property", description: "Listing websites, lead capture and CRM for brokers and developers." },
    { title: "Hospitality & F&B", description: "Restaurant ordering, hotel and tour booking websites with WhatsApp integration." },
    { title: "CRM & ERP", description: "Sales, inventory, billing and HR systems tailored to trading and service companies." },
    { title: "AI chatbots", description: "WhatsApp and website assistants that answer customers 24/7 in English or Arabic." },
    { title: "Same working day", description: "Only 1.5 hours' difference, so calls and replies happen during your normal business hours." },
    { title: "Support & maintenance", description: "Ongoing updates, hosting and improvements after launch." },
  ],
  benefits: [
    "Working days overlap almost completely (India is UTC+5:30, UAE UTC+4)",
    "English and Arabic (RTL) interfaces",
    "Quotes in AED or USD",
    "WhatsApp-first communication",
    "Fixed scope and price before work starts",
    "Weekly demos and same-day replies",
    "You own all code, design and content",
    "Support and hosting after launch",
  ],
  faqs: [
    {
      question: "Do you have an office in Dubai?",
      answer:
        "No. We are an Indian company headquartered in Guwahati, Assam, and work with UAE and GCC clients remotely. With only 1.5 hours' time difference, calls and replies happen during your normal working day.",
    },
    {
      question: "Can you build an Arabic website or app?",
      answer:
        "Yes. We build bilingual English–Arabic interfaces with proper right-to-left layouts, Arabic fonts and a language switcher. You supply or approve the Arabic copy, or we can work with your translator.",
    },
    {
      question: "Which currency do you quote in?",
      answer: "We quote GCC projects in AED or USD after a free discovery call, with a fixed scope and price in writing.",
    },
    {
      question: "Can you integrate local payment methods?",
      answer:
        "Yes. Alongside Stripe and PayPal we can integrate regional payment gateways, Apple Pay and cash-on-delivery flows, depending on your business and what your provider supports.",
    },
  ],
  ctaTitle: "Planning a project in the UAE or GCC?",
  ctaDescription: "Message us on WhatsApp or book a call during your working day. We reply the same day.",
}

const australia: LocationPage = {
  slug: "australia",
  group: "international",
  cardTitle: "Australia & New Zealand",
  cardBlurb: "AUD quotes and an overlap with the Australian afternoon.",
  area: { type: "Country", names: ["Australia", "New Zealand"] },
  legacyPaths: [],
  name: "Offshore Web & App Development for Australian Businesses",
  shortName: "Australia",
  icon: "globe",
  metaTitle: "Offshore Web & App Development for Australian Businesses",
  metaDescription:
    "Websites, apps, SaaS and AI for Australian and NZ businesses from a senior Indian team. AUD quotes, Privacy Act-aware builds, overlap with the Australian afternoon.",
  keywords: [],
  badge: "For Australia & New Zealand · Quoted in AUD",
  headline: "Senior developers in India",
  headlineAccent: "for Australian businesses",
  subheadline:
    "Websites, mobile apps, SaaS platforms and AI automation for Australian and New Zealand startups, agencies and SMEs, with a working day that overlaps your afternoon.",
  summary:
    "Gen AI Digital Solutions is an Indian software development company (HQ: Guwahati, Assam) that works remotely with Australian and New Zealand businesses to build websites, web and mobile apps, SaaS platforms and AI chatbots. India's morning is Australia's afternoon, giving several hours of live overlap each day; projects are quoted in AUD with a fixed scope.",
  description:
    "India is 4.5 hours behind Sydney and Melbourne (5.5 hours during Australian daylight saving), so our morning lines up with your afternoon for calls and quick decisions. We are used to working with founders and agencies remotely through Slack, email and video, with weekly demo links and clear written updates. We build with the Australian Privacy Act and accessibility expectations in mind, and integrate the payment and shipping tools Australian customers expect.",
  featuresTitle: "What Australian businesses hire us for",
  features: [
    { title: "Startup MVPs", description: "Lean web and mobile MVPs that you can launch, test and grow." },
    { title: "Agency white-label", description: "Reliable extra capacity for Australian design and digital agencies, under your brand." },
    { title: "SaaS platforms", description: "Subscription web apps with Stripe billing, dashboards, roles and integrations." },
    { title: "E-commerce", description: "Shopify and custom stores with Stripe, PayPal, Afterpay and Australia Post/Sendle shipping, with GST-inclusive pricing." },
    { title: "Mobile apps", description: "Android & iOS apps from one codebase, published to both stores." },
    { title: "AI & automation", description: "Chatbots and workflow automations that cut repetitive admin work." },
    { title: "Privacy-aware builds", description: "Privacy notices, consent and minimal data collection with the Privacy Act 1988 in mind; local hosting where required." },
    { title: "Accessible websites", description: "Fast, WCAG-focused marketing sites with a CMS your team can update." },
    { title: "Ongoing support", description: "Retainers for maintenance, hosting and continuous improvement." },
  ],
  benefits: [
    "Senior engineers at a fraction of Australian rates",
    "Quotes and invoices in AUD",
    "Our morning overlaps your afternoon",
    "Privacy Act and accessibility considered from the start",
    "Fixed scope and price before work starts",
    "Weekly demos and clear written updates",
    "NDA on request; you own all code and IP",
    "Comfortable with Slack, Jira, Notion and GitHub",
  ],
  faqs: [
    {
      question: "Do you have an office in Australia?",
      answer: "No. We are an Indian company headquartered in Guwahati, Assam, and work with Australian and NZ clients fully remotely.",
    },
    {
      question: "How much overlap is there between our working hours?",
      answer:
        "India is 4.5 hours behind Sydney (5.5 hours during Australian daylight saving), so the Indian morning overlaps your afternoon. We schedule calls in that window and send written updates every day.",
    },
    {
      question: "Do you quote in Australian dollars?",
      answer: "Yes. Projects are quoted in AUD after a free discovery call, with a fixed scope and price in writing before work starts.",
    },
    {
      question: "Will you sign an NDA, and who owns the code?",
      answer: "Yes, we sign an NDA on request, and once the project is paid for you own the code, design and content.",
    },
  ],
  ctaTitle: "Planning a project for your Australian business?",
  ctaDescription: "Book a free call in your afternoon. You'll get a fixed AUD quote within 24 hours of it.",
}

export const LOCATION_PAGES: LocationPage[] = [india, uk, us, uae, australia]

export function getLocation(slug: string) {
  return LOCATION_PAGES.find((l) => l.slug === slug)
}

export const INTERNATIONAL_MARKETS = ["United Kingdom", "United States", "UAE & GCC", "Australia", "New Zealand", "Canada", "Europe", "Singapore"]

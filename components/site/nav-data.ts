import { Bot, Code2, Database, Globe, Smartphone, TrendingUp, Hotel, GraduationCap, ShoppingBag, Car, Stethoscope, Rocket } from "lucide-react"
import type { TileTone } from "./ui"

export const serviceLinks = [
  { name: "Website Development", href: "/services/web-development", desc: "Fast, SEO-ready business sites & stores", icon: Globe, tone: "peach" as TileTone },
  { name: "Mobile App Development", href: "/services/mobile-app-development", desc: "Android & iOS from one codebase", icon: Smartphone, tone: "lilac" as TileTone },
  { name: "Custom Software", href: "/services/custom-software-development", desc: "Dashboards, portals & internal tools", icon: Code2, tone: "sky" as TileTone },
  { name: "CRM & ERP Systems", href: "/services/crm-erp-development", desc: "Leads, stock, billing & staff in one place", icon: Database, tone: "sage" as TileTone },
  { name: "AI Chatbots & Automation", href: "/services/ai-solutions", desc: "WhatsApp & website bots that work 24/7", icon: Bot, tone: "butter" as TileTone },
  { name: "SEO & Digital Marketing", href: "/services", desc: "Google, Maps & AI-search visibility", icon: TrendingUp, tone: "rose" as TileTone },
]

export const industryLinks = [
  { name: "Hotels & Restaurants", href: "/projects", icon: Hotel, tone: "peach" as TileTone },
  { name: "Schools & Coaching", href: "/projects", icon: GraduationCap, tone: "lilac" as TileTone },
  { name: "Retail & Wholesale", href: "/services/web-development", icon: ShoppingBag, tone: "sage" as TileTone },
  { name: "Car Dealerships", href: "/car-dealerships", icon: Car, tone: "sky" as TileTone },
  { name: "Clinics & Healthcare", href: "/services/custom-software-development", icon: Stethoscope, tone: "rose" as TileTone },
  { name: "Startups & SaaS", href: "/services/custom-software-development", icon: Rocket, tone: "butter" as TileTone },
]

export const indiaLocationLinks = [
  { name: "Guwahati (HQ)", href: "/web-development-company-guwahati" },
  { name: "Northeast India", href: "/northeast-india" },
  { name: "All of India", href: "/locations/india" },
]

export const internationalLocationLinks = [
  { name: "United Kingdom", href: "/locations/united-kingdom" },
  { name: "United States", href: "/locations/united-states" },
  { name: "UAE & Middle East", href: "/locations/uae" },
  { name: "Australia & NZ", href: "/locations/australia" },
]

export const locationLinks = [...indiaLocationLinks, ...internationalLocationLinks, { name: "All locations", href: "/locations" }]

export const neCities = ["Guwahati", "Shillong", "Silchar", "Dibrugarh", "Jorhat", "Tezpur", "Imphal", "Agartala", "Itanagar", "Kohima", "Aizawl", "Gangtok"]

export const primaryLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services", menu: "services" as const },
  { name: "Industries", href: "/projects", menu: "industries" as const },
  { name: "Locations", href: "/locations", menu: "locations" as const },
  { name: "Portfolio", href: "/projects" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
]

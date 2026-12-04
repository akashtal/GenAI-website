import Image from "next/image"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { CtaBand } from "@/components/site/cta-band"
import { AccentBright, Button, PageHero } from "@/components/site/ui"

// Real screenshots only – never add placeholder work here.
const projects = [
  {
    id: 1,
    title: "Video Analytics Platform",
    category: "AI & Machine Learning",
    description: "A comprehensive real-time video analytics platform with AI-powered object detection, event tracking, and advanced reporting capabilities. Supports multiple camera feeds with real-time processing and alerting system.",
    image: "/video.png",
    tags: ["Next.js", "Node.js", "WebSockets", "MongoDB", "TensorFlow.js", "Redis"],
    
  },
  {
    id: 2,
    title: "School Management System",
    category: "Educational Technology",
    description: "A comprehensive school management system built with PHP and MySQL, featuring student enrollment, teacher management, class scheduling, and admin dashboards. Styled with Bootstrap for responsive design.",
    image: "/school-dash.jpeg",
    tags: ["PHP", "MySQL", "Bootstrap", "CSS", "JavaScript"],
    
  },
  {
    id: 3,
    title: "E-commerce Platform",
    category: "E-commerce Solution",
    description: "A dynamic e-commerce platform built with PHP and MySQL, featuring product catalog management, shopping cart, secure checkout, order tracking, and admin dashboard.",
    image: "/ecom-1.jpeg",
    tags: ["PHP", "MySQL", "Bootstrap", "CSS", "JavaScript"],
    
  },
  {
    id: 4,
    title: "Task Management App",
    category: "Productivity Tool",
    description: "Collaborative task management application with real-time updates, team collaboration, file sharing, and progress tracking. Includes kanban boards and calendar integration.",
    image: "/task.png",
    tags: ["Next.js", "Socket.io", "PostgreSQL", "Prisma", "NextAuth", "Tailwind CSS"],
    
  },
  {
    id: 5,
    title: "Multi Theme Selector",
    category: "UI Component",
    description: "A customizable theme selector allowing users to switch between multiple color schemes and UI themes in real time, with preferences saved for future visits.",
    image: "/multi-theam.png",
    tags: ["React", "TypeScript", "Tailwind CSS", "Context API", "LocalStorage"],
    
  },
  {
    id: 6,
    title: "Portfolio Website",
    category: "Personal Branding",
    description: "Modern, responsive portfolio website with smooth animations, dark mode support, contact form, and SEO optimization. Built with performance and accessibility in mind.",
    image: "/port.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Icons"],
    
  },
  {
    id: 7,
    title: "E-commerce WordPress Store",
    category: "WordPress Development",
    description: "A fully functional e-commerce platform built with WordPress and WooCommerce, featuring custom themes, payment gateway integration, and inventory management.",
    image: "/e1.jpeg",
    tags: ["WordPress", "WooCommerce", "PHP", "MySQL", "Custom CSS", "PayPal API"],
    
  },
  {
    id: 8,
    title: "Creative Portfolio WordPress",
    category: "WordPress Development",
    description: "A stunning portfolio website built with WordPress featuring custom post types, advanced custom fields, responsive design, SEO optimization, and gallery showcase.",
    image: "/p1.jpeg",
    tags: ["WordPress", "PHP", "ACF", "Custom CSS", "SEO", "Contact Form 7"],
    
  },
  {
    id: 9,
    title: "Company Data Scraper",
    category: "Data Extraction",
    description: "An automated web scraping solution built with Next.js that extracts company details, contact information, market data, and business insights from multiple sources.",
    image: "/web-scap.png",
    tags: ["Next.js", "Puppeteer", "Cheerio", "Node.js", "MongoDB", "CSV Export"],
    
  },
  {
    id: 10,
    title: "Analytics Dashboard Pro",
    category: "Data Visualization",
    description: "An interactive data visualization dashboard featuring dynamic charts, real-time data updates, filtering capabilities, and comprehensive business intelligence visualization.",
    image: "/data-v.png",
    tags: ["Next.js", "D3.js", "Recharts", "Shadcn UI", "TypeScript", "Chart.js"],
    
  },
  {
    id: 11,
    title: "AI/ML Company Official Website",
    category: "Corporate Website",
    description: "A modern and professional corporate website for an AI/ML company featuring responsive design, interactive elements, service showcases, and team profiles.",
    image: "/goti.png",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "SEO"],
    
  },
  {
    id: 12,
    title: "HashView – Business Review & Rewards App",
    category: "Mobile App (iOS & Android)",
    description: "Turn Real Feedback into Repeat Revenue The automated customer engagement platform that trades instant rewards for verified, real-time reviews. Boost retention and grow your reputation—effortlessly.",
    image: "/6.jpeg",
    tags: ["React Native", "Node.js", "Socket.io", "MongoDB", "Prisma", "NextAuth", "Tailwind CSS", "Shadcn UI", "TypeScript", "Firebase", "Firestore", "Cloud Functions", "Cloud Storage"],
    
  },
  {
    id: 13,
    title: "Ecommerce Mobile App",
    category: "E-commerce Mobile App (iOS & Android)",
    description: "B2B ecommerce mobile app ios and android with admin dashboard and user dashboard with all the features of an e-commerce platform.",
    image: "/3.jpeg",
    tags: ["React Native", "Node.js", "Socket.io", "MongoDB", "Prisma", "NextAuth", "Tailwind CSS", "Shadcn UI", "TypeScript", "Firebase", "Firestore", "Cloud Functions", "Cloud Storage"],
    
  },
]

const gradients = ["from-[#fff1ea] to-[#ffe0cf]", "from-[#f0eeff] to-[#e2ddff]", "from-[#e8f8f0] to-[#d2f1e1]", "from-[#eaf3ff] to-[#d8e8ff]", "from-[#fff6e2] to-[#ffebbd]"]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <SiteHeader />
      <main>
        <PageHero
          crumbs={[{ name: "Portfolio" }]}
          eyebrow="Our work"
          title={
            <>
              Websites, apps &amp; AI platforms <AccentBright>we&apos;ve shipped</AccentBright>
            </>
          }
          intro={`${projects.length} projects across web, mobile, e-commerce, dashboards and AI, for clients in India, the UK and USA.`}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#quote" arrow event="cta_click" params={{ location: "projects_hero" }}>
              Start your project
            </Button>
            <Button href="/services" variant="outlineLight">
              Our services
            </Button>
          </div>
        </PageHero>

        <section aria-label="Projects" className="px-4 py-20 lg:py-24">
          <ul className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <li key={p.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]">
                <div className={`relative h-60 overflow-hidden bg-gradient-to-br ${gradients[i % gradients.length]} px-6 pt-6`}>
                  <div className="relative h-full overflow-hidden rounded-t-2xl shadow-[0_20px_40px_-20px_rgba(20,23,58,0.5)]">
                    <Image
                      src={p.image}
                      alt={`${p.title} – ${p.category}`}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      loading={i < 3 ? "eager" : "lazy"}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-navy shadow-sm">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-extrabold tracking-tight text-navy">{p.title}</h2>
                  <p className="mt-2 flex-1 leading-relaxed text-body">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 6).map((t) => (
                      <li key={t} className="rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-navy/70">
                        {t}
                      </li>
                    ))}
                    {p.tags.length > 6 && <li className="rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-mute">+{p.tags.length - 6}</li>}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <CtaBand title={<>Have a project in mind?</>} intro="Tell us what you want to build. You'll get a clear plan and a fixed quote within 24 hours." location="projects_cta" />
      </main>
      <SiteFooter />
    </div>
  )
}

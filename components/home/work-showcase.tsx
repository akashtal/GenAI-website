import Image, { type StaticImageData } from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import hashviewImg from "@/public/6.jpeg"
import hashviewImg2 from "@/public/1.jpeg"
import videoImg from "@/public/video.png"
import ecomAppImg from "@/public/3.jpeg"
import ecomAppImg2 from "@/public/4.jpeg"
import schoolImg from "@/public/school-dash.jpeg"
import { Accent, Button, SectionHeading } from "@/components/site/ui"

type Case = {
  title: string
  tag: string
  where: string
  outcome: string
  stack: string[]
  kind: "phone" | "desktop"
  images: StaticImageData[]
  bg: string
}

// Real projects from /projects – lead with the outcome, not the tech.
const cases: Case[] = [
  {
    title: "HashView – Reviews & Rewards App",
    tag: "Mobile app",
    where: "Hospitality · United Kingdom",
    outcome: "Restaurants and hotels trade instant rewards for verified Google reviews.",
    stack: ["React Native", "Firebase", "Node.js"],
    kind: "phone",
    images: [hashviewImg, hashviewImg2],
    bg: "from-[#efeaff] to-[#fbe9ff]",
  },
  {
    title: "AI Video Analytics Platform",
    tag: "AI platform",
    where: "Industrial safety",
    outcome: "Real-time object detection across camera feeds, with alerts and reporting.",
    stack: ["Next.js", "TensorFlow.js", "WebSockets"],
    kind: "desktop",
    images: [videoImg],
    bg: "from-[#e8f1ff] to-[#eefaf5]",
  },
  {
    title: "B2B Ordering App",
    tag: "E-commerce app",
    where: "Wholesale · Industrial supplies",
    outcome: "Trade customers order from their phones; the owner runs stock and orders from one dashboard.",
    stack: ["React Native", "MongoDB", "Admin panel"],
    kind: "phone",
    images: [ecomAppImg, ecomAppImg2],
    bg: "from-[#fff1e6] to-[#fff8e0]",
  },
  {
    title: "School Management System",
    tag: "Custom software",
    where: "Education",
    outcome: "Admissions, teachers, timetables and fees in one dashboard instead of registers and Excel.",
    stack: ["PHP", "MySQL", "Dashboards"],
    kind: "desktop",
    images: [schoolImg],
    bg: "from-[#e9fbf2] to-[#eaf3ff]",
  },
]

function Visual({ item }: { item: Case }) {
  if (item.kind === "phone") {
    return (
      <div className="flex h-full items-end justify-center gap-4 px-6 pt-8">
        {item.images.map((img, i) => (
          <div
            key={i}
            className={`w-[40%] max-w-[180px] overflow-hidden rounded-[1.4rem] border-[5px] border-navy shadow-[0_24px_48px_-20px_rgba(20,23,58,0.6)] transition-transform duration-500 ${
              i === 0 ? "translate-y-6 group-hover:translate-y-3" : "translate-y-14 group-hover:translate-y-10"
            }`}
          >
            <Image src={img} alt={`${item.title} – screen ${i + 1}`} placeholder="blur" sizes="180px" quality={70} className="h-auto w-full" />
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="flex h-full items-end px-6 pt-8 sm:px-8">
      <div className="w-full translate-y-5 overflow-hidden rounded-t-xl bg-white shadow-[0_24px_48px_-20px_rgba(20,23,58,0.5)] ring-1 ring-navy/10 transition-transform duration-500 group-hover:translate-y-2">
        <Image src={item.images[0]} alt={`${item.title} – dashboard`} placeholder="blur" sizes="(min-width: 1024px) 560px, 92vw" quality={70} className="h-auto w-full" />
      </div>
    </div>
  )
}

export function WorkShowcase() {
  return (
    <section id="work" aria-labelledby="work-heading" className="bg-mist px-4 py-20 lg:py-28">
      <SectionHeading
        id="work-heading"
        eyebrow="Our portfolio"
        title={
          <>
            Real products, <Accent>live with real users</Accent>
          </>
        }
        intro="From a UK hospitality app to AI safety cameras on factory floors – a slice of what we've shipped."
      />
      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2">
        {cases.map((item) => (
          <Link key={item.title} href="/projects" className="group overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(20,23,58,0.45)]">
            <div className={`h-64 overflow-hidden bg-gradient-to-br sm:h-80 ${item.bg}`}>
              <Visual item={item} />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-peach px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand">{item.tag}</span>
                <span className="text-xs font-semibold text-mute">{item.where}</span>
              </div>
              <h3 className="mt-4 flex items-start justify-between gap-3 text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                {item.title}
                <ArrowUpRight className="mt-1 size-5 shrink-0 text-navy/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
              </h3>
              <p className="mt-2 leading-relaxed text-body">{item.outcome}</p>
              <p className="mt-4 text-sm font-semibold text-mute">{item.stack.join(" · ")}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button href="/projects" variant="dark" arrow>
          View all projects
        </Button>
      </div>
    </section>
  )
}

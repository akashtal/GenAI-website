import { CalendarCheck, FileText, Hammer, LifeBuoy } from "lucide-react"
import { Accent, IconTile, SectionHeading, type TileTone } from "@/components/site/ui"

const steps: { title: string; when: string; body: string; icon: typeof FileText; tone: TileTone }[] = [
  { title: "Free consultation", when: "Day 1", body: "A 30-minute call or WhatsApp chat about your business, goals and budget.", icon: CalendarCheck, tone: "peach" },
  { title: "Fixed quote & plan", when: "Within 48 hours", body: "Scope, timeline and a fixed price in writing. No surprise bills later.", icon: FileText, tone: "lilac" },
  { title: "Design & build", when: "Weekly demos", body: "A live demo link every week so you see progress and can change direction early.", icon: Hammer, tone: "sky" },
  { title: "Launch & support", when: "Ongoing", body: "We launch, train your team and stay on for fixes, updates and growth.", icon: LifeBuoy, tone: "sage" },
]

export function ProcessSteps() {
  return (
    <section id="process" aria-labelledby="process-heading" className="px-4 py-20 lg:py-28">
      <SectionHeading
        id="process-heading"
        eyebrow="How it works"
        title={
          <>
            From first message to launch – <Accent>no guesswork</Accent>
          </>
        }
      />
      <ol className="relative mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <span className="absolute left-[12%] right-[12%] top-7 hidden border-t-2 border-dashed border-line lg:block" aria-hidden="true" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative rounded-3xl bg-white p-7 ring-1 ring-line">
            <div className="flex items-center justify-between">
              <IconTile icon={s.icon} tone={s.tone} size="lg" />
              <span className="text-5xl font-extrabold tracking-tight text-navy/10" aria-hidden="true">
                0{i + 1}
              </span>
            </div>
            <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-brand">{s.when}</p>
            <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-navy">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-body">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

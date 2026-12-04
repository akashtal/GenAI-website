import { SectionHeading } from "@/components/site/ui"

// Logos served from public CDNs (already used on the live site). Plain <img> with lazy loading.
const stack = [
  { name: "Next.js", src: "https://cdn.worldvectorlogo.com/logos/next-js.svg" },
  { name: "React Native", src: "https://cdn.worldvectorlogo.com/logos/react-native-1.svg" },
  { name: "Flutter", src: "https://cdn.worldvectorlogo.com/logos/flutter.svg", featured: true },
  { name: "Node.js", src: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
  { name: "iOS", src: "https://cdn.worldvectorlogo.com/logos/apple-13.svg" },
  { name: "Android", src: "https://www.vectorlogo.zone/logos/android/android-icon.svg" },
  { name: "MongoDB", src: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  { name: "AWS", src: "https://cdn.worldvectorlogo.com/logos/aws-2.svg" },
]

export function TechStack() {
  return (
    <section aria-labelledby="stack-heading" className="px-4 pb-4 pt-20 lg:pt-28">
      <SectionHeading
        id="stack-heading"
        eyebrow="Our core tech stack"
        title="Built on the same technology as top product teams"
      />
      <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {stack.map((t) => (
          <li
            key={t.name}
            className={`group flex flex-col items-center justify-center gap-3 rounded-3xl p-5 text-center transition-all duration-200 hover:-translate-y-1 ${
              t.featured ? "bg-navy text-white shadow-[0_20px_40px_-20px_rgba(20,23,58,0.8)]" : "bg-white text-navy ring-1 ring-line hover:shadow-[0_20px_40px_-24px_rgba(20,23,58,0.4)]"
            }`}
          >
            <img src={t.src} alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11 object-contain" />
            <span className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${t.featured ? "bg-brand text-white" : "bg-mist text-navy"}`}>{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

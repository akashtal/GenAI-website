import type { CSSProperties, ReactNode } from "react"
import { BarChart3, Lock, Mail, Settings } from "lucide-react"

/*
 * Isometric 3D hero illustration, built from real CSS 3D boxes (no image files, no JS).
 * Floor plane: x → up-right on screen, y → down-right; z is height. Visible faces of a box are
 * its top, its front (+y, lower-right) and its left side (-x, lower-left).
 */

const S = 320 // floor size in px (before projection)
const PLATFORM_H = 16

type BoxProps = {
  x: number
  y: number
  w: number
  d: number
  h: number
  z?: number
  top: string
  front: string
  left: string
  topContent?: ReactNode
  frontContent?: ReactNode
  radius?: number
}

const p3d: CSSProperties = { transformStyle: "preserve-3d" }

function Box({ x, y, w, d, h, z = 0, top, front, left, topContent, frontContent, radius = 4 }: BoxProps) {
  return (
    <div style={{ ...p3d, position: "absolute", left: x, top: y, width: w, height: d, transform: `translateZ(${z}px)` }}>
      {/* left side (x = 0) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: h, height: d, background: left, transformOrigin: "left", transform: "rotateY(-90deg)" }} />
      {/* front (y = d), content upright */}
      <div
        style={{ position: "absolute", left: 0, top: d - h, width: w, height: h, background: front, transformOrigin: "bottom", transform: "rotateX(-90deg)", overflow: "hidden" }}
      >
        {frontContent}
      </div>
      {/* top */}
      <div style={{ position: "absolute", inset: 0, background: top, borderRadius: radius, transform: `translateZ(${h}px)`, overflow: "hidden" }}>{topContent}</div>
    </div>
  )
}

/** A flat card that always faces the viewer, floating at height h above floor point (x, y). */
function Billboard({ x, y, h, delay = 0, children }: { x: number; y: number; h: number; delay?: number; children: ReactNode }) {
  return (
    <div
      style={{ ...p3d, position: "absolute", left: x, top: y, width: 0, height: 0, transform: `translateZ(${h}px) rotateZ(45deg) rotateX(-55deg)` }}
    >
      <div className="absolute -translate-x-1/2 -translate-y-full" style={{ animationDelay: `${delay}s` }}>
        <div className="motion-safe:animate-[iso-float_5s_ease-in-out_infinite]" style={{ animationDelay: `${delay}s` }}>
          {children}
        </div>
      </div>
    </div>
  )
}

function Logo({ src, label }: { src: string; label: string }) {
  return (
    <span className="flex size-14 items-center justify-center rounded-2xl bg-white shadow-[0_18px_30px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/5" title={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={30} height={30} className="size-[30px] object-contain" />
    </span>
  )
}

const tile = (bg: string, icon: ReactNode) => (
  <div className="flex size-full items-center justify-center text-white" style={{ background: bg }}>
    {icon}
  </div>
)

function Screen() {
  // Dashboard on the monitor's front face
  return (
    <div className="flex size-full flex-col gap-1.5 bg-[#f4f5fb] p-2">
      <div className="flex items-center gap-1">
        <span className="size-1.5 rounded-full bg-[#ff5f57]" />
        <span className="size-1.5 rounded-full bg-[#febc2e]" />
        <span className="size-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-1 h-1.5 flex-1 rounded-full bg-[#e4e6f0]" />
      </div>
      <div className="flex flex-1 gap-1.5">
        <div className="w-6 space-y-1 rounded bg-[#14173a] p-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-1 rounded-full ${i === 1 ? "bg-[#ff6b35]" : "bg-white/30"}`} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="grid grid-cols-3 gap-1">
            {["#6d5df6", "#12b76a", "#ff6b35"].map((c) => (
              <div key={c} className="h-4 rounded" style={{ background: c }} />
            ))}
          </div>
          <div className="flex flex-1 items-end gap-[3px] rounded bg-white p-1.5">
            {[40, 65, 45, 80, 60, 95, 70, 85].map((v, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${v}%`, background: i % 2 ? "#ff6b35" : "#14173a" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function PhoneScreen() {
  return (
    <div className="flex size-full flex-col gap-1 bg-white p-1.5">
      <div className="h-3 rounded bg-[#d9400f]" />
      <div className="h-6 rounded bg-[#fff1ea]" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-1">
          <span className="size-3 shrink-0 rounded bg-[#f0eeff]" />
          <span className="h-1 flex-1 rounded-full bg-[#e4e6f0]" />
        </div>
      ))}
      <div className="mt-auto h-2.5 rounded-full bg-[#14173a]" />
    </div>
  )
}

function ServerFront() {
  return (
    <div className="flex size-full items-center gap-1.5 px-2">
      <span className="size-1.5 rounded-full bg-[#12b76a] motion-safe:animate-pulse" />
      <span className="size-1.5 rounded-full bg-[#ffa41b]" />
      <span className="ml-1 h-1 flex-1 rounded-full bg-white/25" />
      <span className="h-1 w-3 rounded-full bg-white/25" />
    </div>
  )
}

export function HeroScene() {
  const pz = PLATFORM_H
  return (
    <div className="pointer-events-none absolute inset-0 origin-center select-none scale-[0.62] sm:scale-[0.85] lg:scale-[0.78] xl:scale-100" aria-hidden="true">
      <div
        style={{
          ...p3d,
          position: "absolute",
          left: "50%",
          top: "56%",
          width: S,
          height: S,
          marginLeft: -S / 2,
          marginTop: -S / 2,
          transform: "rotateX(55deg) rotateZ(-45deg)",
        }}
      >
        {/* Platform */}
        <Box
          x={0}
          y={0}
          w={S}
          d={S}
          h={PLATFORM_H}
          top="#262b66"
          front="linear-gradient(#ff6b35 0 3px, #1b1f4d 3px)"
          left="linear-gradient(90deg, #11143a, #15184a)"
          radius={10}
          topContent={
            <svg width={S} height={S} className="absolute inset-0">
              <defs>
                <pattern id="iso-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width={S} height={S} fill="url(#iso-grid)" />
              {/* dashed data paths between the pieces */}
              <g fill="none" stroke="#ff6b35" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round">
                <path d="M62 62 H140 V45" />
                <path d="M66 155 H140 V200 H200" />
                <path d="M62 252 H120" />
                <path d="M235 190 V150 H180" />
              </g>
            </svg>
          }
        />

        {/* Monitor + stand */}
        <Box x={206} y={44} w={26} d={18} h={14} z={pz} top="#c9cde3" front="#a9aecb" left="#8d92b3" radius={3} />
        <Box
          x={150}
          y={34}
          w={140}
          d={10}
          h={104}
          z={pz + 14}
          top="#3a3f7a"
          front="#2a2f6b"
          left="#1d2152"
          radius={3}
          frontContent={
            <div className="size-full p-[5px]">
              <Screen />
            </div>
          }
        />

        {/* Phone */}
        <Box
          x={40}
          y={128}
          w={52}
          d={8}
          h={96}
          z={pz}
          top="#3a3f7a"
          front="#0b0d24"
          left="#14173a"
          radius={3}
          frontContent={
            <div className="size-full p-[4px]">
              <div className="size-full overflow-hidden rounded-[5px]">
                <PhoneScreen />
              </div>
            </div>
          }
        />

        {/* Server / database stack */}
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            x={200}
            y={196}
            w={70}
            d={70}
            h={20}
            z={pz + i * 24}
            top={i === 2 ? "#6d5df6" : "#4b4fa8"}
            front="#2f3384"
            left="#23266a"
            radius={4}
            frontContent={<ServerFront />}
          />
        ))}

        {/* Flat icon tiles on the floor */}
        <Box x={40} y={40} w={44} d={44} h={8} z={pz} top="#6d5df6" front="#5546d8" left="#4536b8" radius={8} topContent={tile("#6d5df6", <Lock className="size-5" />)} />
        <Box x={40} y={232} w={44} d={44} h={8} z={pz} top="#12b76a" front="#0e9558" left="#0b7a48" radius={8} topContent={tile("#12b76a", <BarChart3 className="size-5" />)} />
        <Box x={120} y={232} w={44} d={44} h={8} z={pz} top="#ff6b35" front="#e2541f" left="#c44515" radius={8} topContent={tile("#ff6b35", <Settings className="size-5" />)} />
        <Box x={100} y={46} w={40} d={40} h={8} z={pz} top="#ffa41b" front="#e48d0c" left="#c27608" radius={8} topContent={tile("#ffa41b", <Mail className="size-5" />)} />

        {/* Floating tech logos (the stack we actually use) */}
        <Billboard x={225} y={40} h={175} delay={0}>
          <Logo src="https://cdn.worldvectorlogo.com/logos/next-js.svg" label="Next.js" />
        </Billboard>
        <Billboard x={66} y={128} h={150} delay={1.2}>
          <Logo src="https://cdn.worldvectorlogo.com/logos/react-native-1.svg" label="React Native" />
        </Billboard>
        <Billboard x={150} y={150} h={70} delay={2.1}>
          <Logo src="https://cdn.worldvectorlogo.com/logos/flutter.svg" label="Flutter" />
        </Billboard>
        <Billboard x={235} y={231} h={125} delay={0.6}>
          <Logo src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" label="Node.js" />
        </Billboard>
        <Billboard x={70} y={50} h={95} delay={1.7}>
          <Logo src="https://cdn.worldvectorlogo.com/logos/aws-2.svg" label="AWS" />
        </Billboard>
        <Billboard x={150} y={262} h={70} delay={2.6}>
          <span className="flex h-10 items-center rounded-full bg-white px-4 text-sm font-extrabold tracking-wide text-[#14173a] shadow-[0_18px_30px_-12px_rgba(0,0,0,0.55)]">
            SEO <span className="ml-1.5 inline-block size-2 rounded-full bg-[#12b76a]" />
          </span>
        </Billboard>
      </div>
    </div>
  )
}

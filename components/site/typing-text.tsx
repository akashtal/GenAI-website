"use client"

import { useEffect, useState } from "react"

/** Default rotation used in headings across the site (Guwahati first: it's the HQ and the SEO term). */
export const LOCATION_WORDS = ["Guwahati", "India", "North East", "Assam", "the UK", "the USA", "the UAE", "Australia"]

/**
 * Types a word, holds it, deletes it, then types the next – looping forever.
 * The server renders the first word in full, so crawlers and no-JS visitors see real text
 * (e.g. "Development in Guwahati"). With prefers-reduced-motion the words swap without typing.
 */
export function TypingText({
  words = LOCATION_WORDS,
  holdMs = 2000,
  typeMs = 75,
  deleteMs = 40,
  className = "",
}: {
  words?: string[]
  holdMs?: number
  typeMs?: number
  deleteMs?: number
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold")
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const on = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  useEffect(() => {
    if (words.length < 2) return
    const word = words[index]
    let t: number

    if (reduced) {
      t = window.setTimeout(() => {
        const next = (index + 1) % words.length
        setIndex(next)
        setText(words[next])
      }, holdMs)
      return () => window.clearTimeout(t)
    }

    if (phase === "hold") {
      t = window.setTimeout(() => setPhase("delete"), holdMs)
    } else if (phase === "delete") {
      if (text.length === 0) {
        setIndex((i) => (i + 1) % words.length)
        setPhase("type")
        return
      }
      t = window.setTimeout(() => setText(word.slice(0, text.length - 1)), deleteMs)
    } else {
      if (text === word) {
        setPhase("hold")
        return
      }
      t = window.setTimeout(() => setText(word.slice(0, text.length + 1)), typeMs)
    }
    return () => window.clearTimeout(t)
  }, [phase, text, index, words, holdMs, typeMs, deleteMs, reduced])

  return (
    <span className={`whitespace-nowrap ${className}`}>
      <span className="bg-gradient-to-r from-brand-bright to-amber bg-clip-text text-transparent">{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.85em] w-[0.08em] min-w-[3px] translate-y-[0.08em] rounded-full bg-brand-bright motion-safe:animate-[caret-blink_1s_steps(1)_infinite]"
      />
    </span>
  )
}

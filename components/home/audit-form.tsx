"use client"

import { useState, type FormEvent } from "react"
import { BarChart3 } from "lucide-react"
import { trackEvent, whatsappLink } from "@/lib/site"

/**
 * "Free website audit" box. No backend needed: it opens WhatsApp with the URL pre-filled,
 * so the lead lands straight in the team's chat.
 */
export function AuditForm() {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")

  function submit(e: FormEvent) {
    e.preventDefault()
    const v = url.trim()
    if (!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(v)) {
      setError("Please enter your website address, e.g. yourbusiness.com")
      return
    }
    setError("")
    trackEvent("audit_request", { location: "hero" })
    window.open(whatsappLink(`Hi! Please do a free audit of my website: ${v}`), "_blank", "noopener,noreferrer")
  }

  return (
    <form onSubmit={submit} noValidate className="mt-9 max-w-xl">
      <label htmlFor="audit-url" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/70">
        <span className="inline-flex size-6 items-center justify-center rounded-md bg-violet/30 text-white">
          <BarChart3 className="size-3.5" aria-hidden="true" />
        </span>
        Free website audit
      </label>
      <div className="mt-3 flex flex-col gap-2 rounded-2xl bg-white/[0.06] p-2 ring-1 ring-white/15 focus-within:ring-brand-bright sm:flex-row">
        <input
          id="audit-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="Enter your website URL…"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "audit-error" : "audit-help"}
          className="min-h-12 flex-1 rounded-xl bg-transparent px-3 text-base text-white placeholder:text-white/45 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-12 rounded-xl bg-gradient-to-r from-brand to-[#e2560f] px-6 text-sm font-extrabold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5"
        >
          Analyse site
        </button>
      </div>
      {error ? (
        <p id="audit-error" role="alert" className="mt-2 text-sm font-semibold text-amber">
          {error}
        </p>
      ) : (
        <p id="audit-help" className="mt-2 text-sm text-white/55">
          We check speed, SEO and mobile issues and send you a short report on WhatsApp, free.
        </p>
      )}
    </form>
  )
}

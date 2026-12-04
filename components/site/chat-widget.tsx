"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { MessageCircle, Send, X } from "lucide-react"
import { botReply, GREETING, type BotMessage, type ChatState } from "@/lib/chat-bot"
import { trackEvent, whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "@/components/whatsapp-float"

type Msg = (BotMessage & { from: "bot" }) | { from: "user"; text: string }

const SEEN_KEY = "gai_chat_seen"
const AUTO_OPEN_MS = 2500

function safeGet(k: string) {
  try {
    return sessionStorage.getItem(k)
  } catch {
    return null
  }
}
function safeSet(k: string, v: string) {
  try {
    sessionStorage.setItem(k, v)
  } catch {
    /* private mode – ignore */
  }
}

export function ChatWidget() {
  const pathname = usePathname() ?? "/"
  const hidden = pathname.startsWith("/admin") || pathname.startsWith("/login")

  const [open, setOpen] = useState(false)
  const [teaser, setTeaser] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [state, setState] = useState<ChatState>({ stage: "idle" })
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [sending, setSending] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const transcript = useRef<string[]>([])

  // Auto-open once per visit: full panel on desktop, a small teaser bubble on phones.
  useEffect(() => {
    if (hidden || safeGet(SEEN_KEY)) return
    const t = window.setTimeout(() => {
      safeSet(SEEN_KEY, "1")
      if (window.matchMedia("(min-width: 768px)").matches) {
        setOpen(true)
        trackEvent("chat_auto_open")
      } else {
        setTeaser(true)
      }
    }, AUTO_OPEN_MS)
    return () => window.clearTimeout(t)
  }, [hidden])

  // Greeting on first open
  useEffect(() => {
    if (open && msgs.length === 0) {
      setMsgs(GREETING.map((m) => ({ ...m, from: "bot" as const })))
    }
    if (open) setTeaser(false)
  }, [open, msgs.length])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [msgs, typing])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const submitLead = useCallback(async (s: ChatState) => {
    setSending(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: s.name,
          phone: s.phone,
          service: s.service,
          budget: s.budget,
          message: `Chat widget conversation:\n${transcript.current.join("\n")}`.slice(0, 4900),
          source: "chat-widget",
        }),
      })
      // Only a confirmed submission counts as a lead (GA4 key event).
      if (res.ok) trackEvent("generate_lead", { source: "chat_widget", service: s.service })
      setMsgs((m) => [
        ...m,
        res.ok
          ? {
              from: "bot",
              text: `Thanks ${s.name?.split(" ")[0] ?? ""}! ✅ Your request is with the team. We'll contact you on ${s.phone} within 24 hours with a quote. Want to speed things up? Message us on WhatsApp.`,
              link: { label: "Chat on WhatsApp", href: "__whatsapp" },
            }
          : {
              from: "bot",
              text: "Sorry, I couldn't send that just now. Please message us on WhatsApp and we'll reply right away.",
              link: { label: "Chat on WhatsApp", href: "__whatsapp" },
            },
      ])
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "Network problem. Please message us on WhatsApp instead.", link: { label: "Chat on WhatsApp", href: "__whatsapp" } }])
    } finally {
      setSending(false)
    }
  }, [])

  const send = useCallback(
    (value: string, label?: string) => {
      const shown = label ?? value
      if (!value.trim() || typing || sending) return
      if (!value.startsWith("__")) transcript.current.push(`Visitor: ${shown}`)
      setMsgs((m) => [...m, { from: "user", text: shown }])
      setInput("")
      setTyping(true)
      const { messages, state: next, submit } = botReply(value, state)
      setState(next)
      window.setTimeout(() => {
        setTyping(false)
        messages.forEach((b) => transcript.current.push(`Bot: ${b.text}`))
        setMsgs((m) => [...m, ...messages.map((b) => ({ ...b, from: "bot" as const }))])
        if (submit) submitLead(next)
      }, 550)
      trackEvent("chat_message", { stage: next.stage })
    },
    [state, typing, sending, submitLead],
  )

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    send(input)
  }

  if (hidden) return null

  const lastBotIndex = msgs.map((m) => m.from).lastIndexOf("bot")
  const inputHint =
    state.stage === "name" ? "Your name" : state.stage === "phone" ? "Phone / WhatsApp number" : state.stage === "budget" ? "Type or pick a budget" : "Type your message…"

  return (
    <div className="fixed bottom-[5.5rem] left-3 z-[70] md:bottom-6 md:left-6">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Gen AI Digital Solutions"
          className="mb-3 flex h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-1.5rem)] max-w-[24rem] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(20,23,58,0.55)] ring-1 ring-line"
        >
          <div className="relative flex items-center gap-3 bg-navy px-4 py-3.5 text-white">
            <span className="relative inline-flex size-10 items-center justify-center rounded-full bg-white">
              <Image src="/images/gen-ai-logo.png" alt="" width={28} height={28} className="size-7" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-mint ring-2 ring-navy" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block font-extrabold">Gen AI Assistant</span>
              <span className="block text-xs text-white/70">Replies instantly · Team replies within 24h</span>
            </span>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex size-9 items-center justify-center rounded-full hover:bg-white/10" aria-label="Close chat">
              <X className="size-5" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist px-3.5 py-4" aria-live="polite">
            {msgs.map((m, i) =>
              m.from === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[80%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-sm font-medium text-white">{m.text}</p>
                </div>
              ) : (
                <div key={i} className="space-y-2">
                  <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm ring-1 ring-line">{m.text}</p>
                  {m.link && (
                    <a
                      href={whatsappLink(
                        state.service ? `Hi! I'm interested in: ${state.service}${state.budget ? ` (budget ${state.budget})` : ""}.` : undefined,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("contact_whatsapp", { location: "chat_widget" })}
                      className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-bold text-white hover:bg-[#166534]"
                    >
                      <WhatsAppIcon className="size-4" /> {m.link.label}
                    </a>
                  )}
                  {m.chips && i === lastBotIndex && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.chips.map((c) => (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => send(c.value, c.label)}
                          className="rounded-full border border-brand/30 bg-white px-3 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white"
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
            {(typing || sending) && (
              <div className="flex w-14 items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 ring-1 ring-line" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1.5 animate-bounce rounded-full bg-mute" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line bg-white p-2.5">
            <label htmlFor="chat-input" className="sr-only">
              Message
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={inputHint}
              inputMode={state.stage === "phone" ? "tel" : "text"}
              autoComplete={state.stage === "name" ? "name" : state.stage === "phone" ? "tel" : "off"}
              maxLength={500}
              disabled={state.stage === "done"}
              className="min-h-11 flex-1 rounded-full bg-mist px-4 text-sm text-ink placeholder:text-mute focus:outline-none focus:ring-2 focus:ring-brand/40 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || state.stage === "done"}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="size-4.5" />
            </button>
          </form>
        </div>
      )}

      {!open && teaser && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mb-3 block max-w-[15rem] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-left text-sm text-ink shadow-[0_16px_40px_-12px_rgba(20,23,58,0.45)] ring-1 ring-line"
        >
          <span className="block font-extrabold text-navy">Hi! Need a website or app?</span>
          <span className="mt-0.5 block text-mute">Get prices &amp; a free quote here.</span>
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v)
          trackEvent("chat_toggle")
        }}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat"}
        className="group flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-2 shadow-[0_16px_40px_-12px_rgba(20,23,58,0.5)] ring-1 ring-line transition-transform hover:-translate-y-0.5 md:pr-5"
      >
        <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-navy text-white">
          {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
          {!open && <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-brand-bright ring-2 ring-white" aria-hidden="true" />}
        </span>
        <span className="hidden text-left leading-tight md:block">
          <span className="block text-[0.65rem] font-bold uppercase tracking-wider text-mute">Need help?</span>
          <span className="block text-sm font-extrabold text-navy">Chat with us</span>
        </span>
      </button>
    </div>
  )
}

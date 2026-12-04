"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { trackEvent } from "@/lib/site"

type Props = {
  href: string
  event: string
  params?: Record<string, unknown>
  external?: boolean
  className?: string
  children: ReactNode
}

// Tiny client island so sections can stay server components while still firing analytics events.
export function TrackedLink({ href, event, params, external, className, children }: Props) {
  const onClick = () => trackEvent(event, params)
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}

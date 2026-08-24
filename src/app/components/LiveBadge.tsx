'use client'

import { useEffect, useState } from 'react'

const CACHE_TTL_MS = 60_000

type LiveState = { title?: string; viewerCount?: number } | null

export default function LiveBadge({
  label,
  platformKey,
  endpoint,
  url,
}: {
  label: string
  platformKey: string
  endpoint: string
  url: string
}) {
  const [state, setState] = useState<LiveState>(null)

  useEffect(() => {
    // /api/* endpoints are Vercel serverless functions — they don't exist under
    // `next dev` (404s), so fall back to dummy data locally just to preview the badge.
    if (process.env.NODE_ENV === 'development') {
      setState({ title: 'Dummy stream title for local preview', viewerCount: 1234 })
      return
    }

    let cancelled = false
    const cacheKey = `live-status:${platformKey}`

    async function check() {
      try {
        const cached = sessionStorage.getItem(cacheKey)
        if (cached) {
          const { state: cachedState, checkedAt } = JSON.parse(cached)
          if (Date.now() - checkedAt < CACHE_TTL_MS) {
            if (!cancelled) setState(cachedState)
            return
          }
        }

        const res = await fetch(endpoint)
        const data = await res.json()
        const resolved: LiveState = data.live ? { title: data.title, viewerCount: data.viewerCount } : null

        sessionStorage.setItem(cacheKey, JSON.stringify({ state: resolved, checkedAt: Date.now() }))
        if (!cancelled) setState(resolved)
      } catch {
        // status check is best-effort; badge just stays hidden on failure
      }
    }

    check()
    return () => {
      cancelled = true
    }
  }, [endpoint, platformKey])

  if (!state) return null

  return (
    <a
      className={`live-badge live-badge--${platformKey}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="live-badge-dot" aria-hidden="true" />
      <span className="live-badge-label">{label} {platformKey.toUpperCase()}</span>
      {typeof state.viewerCount === 'number' && (
        <span className="live-badge-viewers">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {state.viewerCount.toLocaleString()}
        </span>
      )}
    </a>
  )
}

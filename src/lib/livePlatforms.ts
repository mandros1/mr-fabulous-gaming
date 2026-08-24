// Plain data — deliberately NOT in LiveBadge.tsx, since that file is 'use client'
// and every export from a client module becomes a client-only reference, which
// breaks `.map()`ing over it from a Server Component (Nav.tsx).
//
// Rendered as one <LiveBadge> per entry (see Nav.tsx) — each checks only its own
// platform independently, so if more than one is live at once, they all show,
// left-to-right in this array's order. Add a platform by giving it an
// /api/<name>-status endpoint (see api/twitch-status.js) and an entry here;
// unimplemented endpoints just 404 and are treated as offline, so it's safe to
// list platforms ahead of building them.
export const LIVE_BADGE_PLATFORMS = [
  { key: 'youtube', endpoint: '/api/youtube-status', url: 'https://www.youtube.com/@mrfabulous0/live' },
  { key: 'twitch', endpoint: '/api/twitch-status', url: 'https://www.twitch.tv/mrfabulousy' },
]

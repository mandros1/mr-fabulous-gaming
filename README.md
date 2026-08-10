# Mr. Fabulous Gaming — TikTok App Website

A Next.js app providing the three URLs required for TikTok Developer App registration.

## TikTok Registration URLs

Once deployed, submit these to TikTok:

| Field | URL |
|---|---|
| **Terms of Service URL** | `https://mrfabulousgaming.com/terms` |
| **Privacy Policy URL** | `https://mrfabulousgaming.com/privacy` |
| **Web/Desktop URL** | `https://mrfabulousgaming.com` |

> Replace `mrfabulousgaming.com` with your actual domain.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run locally (dev mode)
npm run dev
# → open http://localhost:3000

# Build for production
npm run build
# → generates /out folder (static export)
```

## Deployment Options

### Vercel (Recommended — free, instant)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import project
3. Deploy — Vercel auto-detects Next.js
4. Add your custom domain in Vercel's dashboard

### Netlify
1. Push to GitHub
2. New site from Git → build command: `npm run build` → publish dir: `out`

### Static Export
The `next.config.js` is already configured with `output: 'export'`.
After `npm run build`, the `/out` folder contains static HTML you can host anywhere.

---

## Customisation Checklist

- [ ] Replace `contact@mrfabulousgaming.com` in `src/dictionaries/en.ts` and `src/dictionaries/hr.ts`
- [ ] Update social links in `src/app/components/HomeContent.tsx` (TikTok, Twitch handles)
- [ ] Update the "Last updated" date for Terms and Privacy in both dictionaries if needed
- [ ] Add your real domain to the README table above before submitting to TikTok
- [ ] Review Terms § 11 "Governing Law" and set the correct jurisdiction

---

## Internationalisation

The site is bilingual: English (default) and Croatian. Because this is a fully static export
(`output: 'export'`, no server/middleware), locale routing is done with plain folders rather than
middleware-based rewrites — this also keeps the URLs already registered with TikTok
(`/`, `/terms`, `/privacy`) unchanged.

| Locale | Home | Terms | Privacy |
|---|---|---|---|
| English (default) | `/` | `/terms` | `/privacy` |
| Croatian | `/hr` | `/hr/terms` | `/hr/privacy` |

All copy lives in `src/dictionaries/en.ts` and `src/dictionaries/hr.ts` — both are typed against the
same `Dictionary` shape, so TypeScript will flag a missing translation if the two ever drift. To add
a language, add a new dictionary file matching that shape, a new top-level `src/app/<locale>/` route
folder (mirroring `src/app/hr/`), and extend `SEGMENT`/`otherLocale` in `src/lib/paths.ts`.

## Project Structure

```
src/
├── dictionaries/
│   ├── en.ts            # English copy (source of truth for the Dictionary type)
│   ├── hr.ts             # Croatian copy
│   └── types.ts           # Shared types (Locale, legal-doc block types)
├── lib/
│   └── paths.ts          # Locale-aware path helpers used by Nav/Footer
└── app/
    ├── fonts.ts           # Shared next/font instances
    ├── globals.css        # Design tokens, shared nav/footer/doc styles
    ├── home.css           # Landing page styles
    ├── components/
    │   ├── Nav.tsx         # Locale-aware nav + language switcher
    │   ├── Footer.tsx
    │   ├── HomeContent.tsx
    │   ├── LegalDoc.tsx     # Shared renderer for Terms/Privacy content blocks
    │   ├── PrivacyContent.tsx
    │   └── TermsContent.tsx
    ├── (en)/               # English routes — route group, adds no URL segment
    │   ├── layout.tsx       # <html lang="en">
    │   ├── page.tsx         # /
    │   ├── terms/page.tsx   # /terms
    │   └── privacy/page.tsx # /privacy
    └── hr/                 # Croatian routes
        ├── layout.tsx       # <html lang="hr">
        ├── page.tsx         # /hr
        ├── terms/page.tsx   # /hr/terms
        └── privacy/page.tsx # /hr/privacy
```

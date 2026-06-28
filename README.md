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

- [ ] Replace `contact@mrfabulousgaming.com` in `/terms/page.tsx` and `/privacy/page.tsx`
- [ ] Update social links in `/page.tsx` (TikTok, Twitch handles)
- [ ] Update the "Last updated" date in Terms and Privacy if needed
- [ ] Add your real domain to the README table above before submitting to TikTok
- [ ] Review Terms § 11 "Governing Law" and set the correct jurisdiction

---

## Project Structure

```
src/app/
├── layout.tsx          # Root layout, fonts, metadata
├── globals.css         # Design tokens, shared nav/footer/doc styles
├── home.css            # Landing page styles
├── page.tsx            # Landing page
├── terms/
│   └── page.tsx        # Terms of Service
├── privacy/
│   └── page.tsx        # Privacy Policy
└── components/
    ├── Nav.tsx
    └── Footer.tsx
```

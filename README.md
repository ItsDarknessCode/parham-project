# Parham Moradi — personal link page

A small, fast, mobile-first personal page. Built with **Next.js 16 (App Router)**,
React 19, Tailwind CSS v4 and framer-motion.

> Migrated from Vite + React SPA to Next.js in v2.0.0.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint (next/core-web-vitals) |
| `npm run typecheck` | TypeScript, no emit |

---

## Structure

```
app/
  layout.tsx           Root layout: fonts, metadata, viewport, backdrop
  page.tsx             Home
  connect/page.tsx     Contact channels
  about/page.tsx       Bento facts + favourites
  not-found.tsx        404
  manifest.ts          PWA manifest (installable on iOS/Android)
  opengraph-image.tsx  Generated 1200x630 social card
  globals.css          Design tokens + base + utilities
components/
  backdrop.tsx         Aurora + stars + particles + grid + vignette
  starfield.tsx        Drifting stars with scroll parallax
  particle-field.tsx   Particles rising from the bottom of the screen
  avatar.tsx           Circular profile photo with an explicit face crop
  brand-icons.tsx      Telegram / Instagram / Phone as full-colour SVG
  tehran-clock.tsx     Live Tehran time + Gregorian and Persian dates
  birthday-countdown.tsx  Permanent "N days to go" card
  celebration.tsx      Birthday takeover (mounted globally)
  confetti.tsx         Dependency-free confetti canvas
  cake.tsx             SVG cake with flickering candles
  page-shell.tsx       Shared frame + sticky back bar
  contact-card.tsx     One contact row with copy
  quick-actions.tsx    Save vCard / Share / QR
  qr-dialog.tsx        Accessible modal
  reveal.tsx           Scroll-reveal + stagger primitives
  toast.tsx            Toast provider (aria-live)
  ui/button.tsx        Button primitive
lib/
  site.ts              ALL content lives here (single source of truth)
  birthday.ts          Tehran-anchored birthday + clock maths
  use-ticker.ts        Time subscription via useSyncExternalStore
  haptics.ts           Vibration helper
```

### Editing content

Everything user-facing — name, role, phone, socials, favourites — is in
`lib/site.ts`. Change it there and it propagates to the pages, the vCard
download, the QR code and the OG image.

---

## Design system

Tokens live in `app/globals.css` under `@theme`. Components consume tokens,
never raw hex values.

- **Void ramp** `void-950 … void-500` — near-black surfaces. The page reads as
  black first; all blue arrives from translucent layers on top.
- **Brand ramp** `brand-100 … brand-700` — accents, CTAs, glows.
- **Ink ramp** `ink-50 … ink-600` — text on black. Body text stays ≥ 4.5:1.
- **Motion** — one set of duration/easing tokens; all animation shares a rhythm.

### Type

| Face | Role |
| --- | --- |
| **Outfit** | Display — names, headings |
| **Plus Jakarta Sans** | Body |
| **JetBrains Mono** | Numerals only — clock, countdown, phone (`.tabular`) |

### Background layers

Painted back to front in `backdrop.tsx`: black base → three drifting aurora
blobs → starfield → rising particles → grid → vignette.

> The backdrop sits at `z-0`, **not** `-z-10`, and `body` has no
> `background-color`. An opaque body background paints *above* negative-z
> children and would hide the whole thing.

### Birthday

`lib/birthday.ts` anchors every calculation to `Asia/Tehran`, so a visitor
anywhere in the world sees the countdown and the celebration flip on the same
day Parham does. On 14 August the site shows confetti, an SVG cake and a
dismissible greeting; every other day it shows the countdown.

### Mobile / iPhone specifics

- `viewportFit: "cover"` plus `.pt-safe` / `.pb-safe` / `.px-safe` utilities
  built on `env(safe-area-inset-*)` keep content clear of the notch, Dynamic
  Island and home indicator.
- `html` is painted navy so iOS rubber-band overscroll never flashes white.
- `-webkit-tap-highlight-color: transparent` with explicit press states instead.
- Body text is ≥ 16px so iOS never auto-zooms.
- All touch targets are ≥ 44×44pt.
- `prefers-reduced-motion` is honoured for both CSS (`globals.css`) and JS
  (`MotionConfig reducedMotion="user"` in `components/providers.tsx`).

---

## Deploying

Vercel auto-detects Next.js — no `vercel.json` needed.

Set one environment variable so metadata, the QR code and the OG image point at
the real domain:

```
NEXT_PUBLIC_SITE_URL = https://your-domain.vercel.app
```

See `DEPLOY.md` for the full release walkthrough (Persian).

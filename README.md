# Turan Design Studio — Website

A premium, minimal single-page marketing site. Pure black-on-white, heavy
white space, sharp typography, restrained motion.

Built with **Next.js 14 (App Router) + TypeScript**, **Tailwind CSS**,
**Framer Motion**, **Lenis** (smooth scroll), and **GSAP + ScrollTrigger**
(parallax). Fully responsive, accessible, and respects
`prefers-reduced-motion`.

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm start
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # Root layout: fonts, smooth scroll, cursor
│  ├─ page.tsx              # Single-page composition
│  ├─ globals.css           # Design system + animations
│  └─ api/report/route.ts   # Lead-capture endpoint (TODO: wire email/CRM)
├─ components/
│  ├─ Nav.tsx               # Sticky nav (transparent → solid white)
│  ├─ Hero.tsx              # Typewriter loop + parallax
│  ├─ WhatWeDo.tsx          # Services list (staggered reveal)
│  ├─ Approach.tsx          # Philosophy + animated funnel
│  ├─ ReportForm.tsx        # Free-report form + validation + success state
│  ├─ Footer.tsx            # Wordmark + legal line
│  ├─ Reveal.tsx            # Scroll fade-up wrapper (reduced-motion aware)
│  ├─ SmoothScroll.tsx      # Lenis + GSAP ticker sync
│  └─ CustomCursor.tsx      # Minimal dot cursor (desktop only)
└─ lib/
   ├─ content.ts            # ALL copy lives here — edit text in one place
   └─ useReducedMotion.ts   # prefers-reduced-motion hook
```

## Editing copy

All visible text is centralized in [`src/lib/content.ts`](src/lib/content.ts).
Change headlines, services, the hero typewriter phrases, form labels, and
footer text there — no component logic to touch.

The three hero typewriter phrases are the `HERO.phrases` array.

## Connecting the form (email / CRM)

The form posts to `POST /api/report`
([`src/app/api/report/route.ts`](src/app/api/report/route.ts)). It validates
input and currently logs leads server-side. A clearly marked `TODO` block
shows where to plug in email (Resend/SendGrid/Postmark) or a CRM
(HubSpot/Salesforce/Pipedrive).

Store all secrets in environment variables (e.g. `.env.local`):

```bash
# .env.local (example — do not commit)
CRM_API_KEY=your_key_here
```

## Brand rules

- Brand name shown everywhere: **Turan Design Studio**.
- Legal name **Turan Empire LLC** appears only in the footer.
- **No prices** anywhere on the site.

## Accessibility & performance

- Semantic HTML, keyboard-navigable, focus-visible inputs.
- `prefers-reduced-motion` disables parallax, smooth scroll, the typewriter
  loop, and the custom cursor (content fades in only).
- Offscreen sections animate on scroll; fonts use `display: swap`.
```

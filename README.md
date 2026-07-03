# SANATAN — Discover the Wisdom of Sanatan Dharma

A premium, production-ready Hindu Dharma & Bhakti knowledge platform built with Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui-style components, and Framer Motion.

## Stack

- **Next.js 14** (App Router, RSC, static generation for article pages)
- **TypeScript** throughout
- **Tailwind CSS** with a custom saffron / gold / cream / maroon design system
- **shadcn/ui**-pattern components (Button, Card, Badge) built on Radix primitives
- **Framer Motion** for hero and micro-interactions
- **next-themes** for light/dark mode
- **lucide-react** icons

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Folder Structure

```
app/                  Route segments (App Router)
  layout.tsx           Root layout, fonts, global SEO metadata, JSON-LD
  page.tsx             Homepage
  articles/             Article listing + [slug] detail pages
  temples/              Temple directory
  festivals/             Festival calendar
  about/                About page
  privacy/, terms/       Legal pages (required for AdSense)
  sitemap.ts, robots.ts  Auto-generated SEO files
components/            Reusable UI (Navbar, Footer, Hero, cards, theme toggle)
  ui/                   Base primitives (Button, Card, Badge)
lib/
  data.ts               Sample content (articles, temples, festivals) — swap for a CMS or DB
  utils.ts               Helpers (cn, formatDate, readingTime)
```

## Content Management

All sample content lives in `lib/data.ts` as typed arrays (`Article`, `Temple`, `Festival`). For production scale, swap this file for:

- A headless CMS (Sanity, Contentful, Payload) queried at build/request time, or
- A database (Postgres via Prisma / Drizzle) with an admin dashboard.

Because pages already read from typed functions (`getArticleBySlug`, etc.), swapping the data source only requires updating `lib/data.ts` — no component changes needed.

## SEO

- Per-page `generateMetadata`, Open Graph and Twitter cards
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt` automatically
- JSON-LD structured data (WebSite + SearchAction on the homepage, Article schema on article pages)
- Semantic headings, skip-to-content link, and visible focus states for accessibility

## AdSense Readiness

- Privacy Policy and Terms pages are scaffolded at `/privacy` and `/terms` — replace placeholder copy before submitting for AdSense review
- Layout has designated content-safe zones; ad slots can be inserted between sections (e.g. after the featured articles grid, or in the article sidebar) without disrupting the reading experience
- Fast, static-first pages (`generateStaticParams` on article routes) support good Core Web Vitals, a ranking and approval factor

## Design System

| Token | Light | Dark |
|---|---|---|
| Background | `#FBF6EC` (cream) | `#150F0A` (temple-bg) |
| Primary | `#E8720C` (saffron) | `#F2934A` |
| Secondary | `#7A1F1F` (maroon) | `#7A1F1F` |
| Accent | `#C9962C` (gold) | `#E4C170` |
| Display font | Rozha One | Rozha One |
| Body font | Inter | Inter |
| Devanagari accent | Noto Sans Devanagari | Noto Sans Devanagari |

Signature elements: an animated diya (lamp) glow behind the hero headline, a temple-silhouette skyline as the hero's horizon line, and a lotus-motif section divider — used sparingly rather than decorative religious imagery throughout.

## Next Steps for Production

1. Replace `lib/data.ts` with a real CMS/database integration.
2. Add real imagery (temple photography, deity art with proper licensing) via `next/image`.
3. Wire up the newsletter form to an email provider (e.g. Resend, Mailchimp).
4. Add search (e.g. Algolia or a simple Fuse.js client-side index).
5. Add Google Analytics / Search Console and the AdSense script once approved.
6. Write real Privacy Policy / Terms copy before requesting AdSense review.

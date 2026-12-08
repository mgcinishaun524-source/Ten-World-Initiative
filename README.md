# Ten World Initiative

Marketing and engagement site for **Ten World Initiative** — a Zimbabwe-founded, Africa-focused social enterprise expanding access to technology, digital learning, and opportunity for underserved schools across the continent.

> One Million Learners. One Connected Africa.

## Overview

A single-page React application served through a custom client-side router. It presents the organisation's mission, solutions, impact, ways to get involved, and contact channels, with an interactive school-application ("Get Technology") flow.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Animation | `motion` (Framer Motion) / GSAP |
| Icons | `lucide-react` |
| Language | TypeScript |

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   └── ui/              # Shared primitives and interactive hero widgets
│       ├── Primitives.tsx        # Reveal, SectionHeader, IOSButton, GlassSurface, EditorialImage
│       ├── aperture-carousel.tsx # About hero carousel
│       ├── geo-globe.tsx         # Interactive globe
│       ├── fracture-hero.tsx     # Home hero
│       ├── quantal-hero.tsx      # Impact hero (particle canvas)
│       ├── arc-card-carousel.tsx
│       └── mission-arch-showcase.tsx
├── data/siteContent.ts  # Centralised marketing copy and organisational data
├── lib/
│   ├── router.tsx       # Custom History API router
│   └── utils.ts
├── pages/               # HomePage, AboutPage, SolutionsPage, ImpactPage, GetInvolvedPage, ContactPage
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# Install dependencies (use --legacy-peer-deps to resolve an esbuild peer conflict
# between the root and Vite dependencies)
npm install --legacy-peer-deps

# Start the dev server on http://localhost:3000
npm run dev
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000, exposed on the LAN |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Type-check with `tsc --noEmit` |

## Notes

- **Routing** — navigation, scroll restoration, and document metadata are handled by the custom History API router in `src/lib/router.tsx` (not a routing library).
- **Content** — all marketing copy and organisational data live in `src/data/siteContent.ts`.
- **Assets** — imagery is referenced via root-relative `/src/assets/...` paths; a custom build step in `vite.config.ts` syncs them into `dist/`.
- **Forms** — the "Get Technology" application and contact forms are currently client-side simulated.

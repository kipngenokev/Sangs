# Sang's Atelier

An elite, editorial showcase application for luxury bathroom & lighting fixtures —
**showers, sinks & basins, seats, chandeliers and taps** — presented like a gallery
exhibition. Buyers browse the collection, save pieces, build a specification and
request a private quotation.

Inspired by the gallery-luxury feel of high-fashion houses: generous whitespace, a
warm ivory canvas, near-black ink, a brass accent, and the **Fraunces** display serif
(via Google Fonts) paired with **Inter**.

## Cross-platform

A single responsive codebase that runs on **any device with a browser** — desktop,
tablet and phone, on any OS. Layouts are tuned for 375 / 768 / 1024 / 1440px.

## Stack

- **React 18 + TypeScript** with **Vite 6**
- **Tailwind CSS v4** (design tokens in `src/index.css`)
- **Framer Motion** for editorial reveal/transition motion
- **React Router** for navigation
- **Lucide** icons
- **Bespoke SVG artwork** (`src/components/FixtureArt.tsx`) — every product plate is
  generated line-art over a tonal gradient. No stock photos: it always renders, loads
  instantly and gives the catalogue one deliberate hand.

## Getting started

```bash
npm install      # already done
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview  # serve the production build
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home — hero, marquee, category index, signature pieces, atelier story, testimonials |
| `/collection` | Catalogue — filter by family, sort, view saved pieces (`?c=`, `?saved=1`, `?sort=`) |
| `/piece/:id` | Product detail — artwork, specs, quantity, add-to-enquiry, related pieces |
| `/atelier` | The house story, pillars, figures and a commission enquiry form |

## State

Cart ("enquiry") and saved pieces persist to `localStorage` via a small reducer-based
store (`src/store/StoreContext.tsx`). The quotation flow is front-end only — wire the
`Request private quotation` and contact submissions to your backend/email when ready.

## Editing the catalogue

All products and categories live in `src/data/products.ts`. Add a product object with a
`category`, two-stop `palette` and `specs`, and it appears across the site automatically.

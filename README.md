# Stencil · Bistro Booking

Voronina Studio template for a boutique café & bistro. Astro 7, static output, vanilla JS only,
self-hosted fonts (Fraunces + Instrument Sans).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Per-client setup — edit `src/data/` only

| File | What it holds |
| --- | --- |
| `site.ts` | business info, hours, **feature flags**, pickup link, booking mode/endpoint, nav |
| `menu.ts` | categories, items, prices, tags (`Popular`, `Decaf`, `Seasonal`, `Vegan`) |
| `reviews.ts` | three curated Google reviews (verbatim, real dates) |

### Feature flags (`site.ts → features`)

- `orderPickup` — Order Pickup buttons (header + hero). Set `pickup.url` to the client's ordering link.
- `tableRequest` — Request a Table buttons + booking module.
- `reviews` — the reviews showcase and its nav link.

### Table requests (`site.ts → booking`)

- `mode: 'form'` + `endpoint: ''` — demo: shows the confirmation state, sends nothing (payload is logged to the console).
- `mode: 'form'` + `endpoint: 'https://…'` — POSTs JSON (`type, date, time, partySize, name, contact, notes, submittedAt, page`)
  to an n8n / Make / Formspree webhook. If the endpoint is on another origin, add it to the CSP `connect-src`.
- `minHoursAhead: 24` — minimum notice. Dates before now + 24 h are blocked, and time slots inside that window are greyed out.
- `mode: 'external'` — all Request a Table buttons open `externalUrl` (OpenTable, Resy, TheFork); the in-page form is not rendered.

### Photos

All photos are **stand-ins** from Unsplash (Unsplash License, hotlinked from images.unsplash.com),
listed in `src/data/photos.ts`; the footer shows a single "Photos: Unsplash" credit. Before launch, ask the client for:
room/interior (hero), street front (Visit), barista pour, pastries, an evening dinner shot, a set table,
one photo per menu category, and six square shots for the gallery.
To use local files, swap `Photo.astro` for Astro's `<Image>`.

### Assumed content to replace

Opening hours, address (street + district only), phone (`(212) 555-0148`, a reserved fictional number), email (`.example`),
menu prices, and the three sample reviews in `reviews.ts` are placeholders.

### Motion

Hero Ken Burns on load, one-time blur reveal on headings and large photos, sticky "One room, three services"
story, one parallax pause. Everything rests under `prefers-reduced-motion`. Script: `src/scripts/cinema.ts`.

## Structure

```
src/
  components/  Header, Hero, Visit, Story, MenuSection, Pause, Gallery, GoogleReviews, BookingRequestForm, Footer, Photo, icons/
  data/        site.ts, menu.ts, reviews.ts, photos.ts
  layouts/     Base.astro (meta, JSON-LD, fonts)
  scripts/     hours.ts (live open/closed), cinema.ts (reveals + parallax)
  styles/      global.css (tokens: cream #F6F1EA, espresso #2B1A12, terracotta #B87333, stone #E7DFD5)
```

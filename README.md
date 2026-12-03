# Wanderlust Explorer — Interactive React &amp; Next.js App

Discover curated travel experiences around the world — from street-food tours in Bangkok to sailing trips in the Adriatic. Built with Next.js, TypeScript, and Tailwind CSS.

## Design References

Before building, I studied several real-world discovery interfaces to guide the card grid, search, and filter UX:

1. **Airbnb** ([airbnb.com](https://www.airbnb.com)) — Clean card-based layout with image-led previews, clear pricing, and a heart icon for wishlisting. Inspired the card grid density and the sticky top navbar.

2. **GetYourGuide** ([getyourguide.com](https://www.getyourguide.com)) — Experience/tour marketplace with top-filter bar (category + destination dropdowns) and URL-driven search. Inspired the filter bar layout and the `/experiences?search=...&category=...` URL pattern.

3. **Booking.com** ([booking.com](https://www.booking.com)) — Robust search-and-filter sidebar with "no results found" messaging and pre-fill of query parameters on load. Inspired the responsive grid and empty-state handling.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero section with call-to-action |
| `/experiences` | Explorer — full grid of 100 experience cards with search and filters |
| `/experiences/[id]` | Detail — full information for one experience |
| `/favorites` | Favorites — list of saved experiences |
| `/profile` | Profile — mock user profile with favorites count |

## Tech Stack

- **Next.js 16** — App Router, Partial Prerendering
- **TypeScript** — Interface-driven types
- **Tailwind CSS 4** — Utility-first styling, responsive design
- **React Context** — Favorites state managed via `FavoritesProvider`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

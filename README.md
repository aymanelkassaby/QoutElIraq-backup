# قوت العراق — Qout Al Iraq

Static website for a fine Iraqi restaurant in Saudi Arabia, built with **Astro** (SSG), plain CSS and vanilla JS.
Arabic (RTL) is served at `/`, English (LTR) at `/en/`. Orders are handed off to WhatsApp — there is no backend.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `http://localhost:4321`   |
| `npm run build`   | Production build to `dist/`             |
| `npm run preview` | Serve the production build locally      |

## Before launch — replace placeholders

Everything business-specific lives in two files:

- **`src/data/siteConfig.js`** — `whatsappNumber` (digits only, e.g. `9665XXXXXXXX`), `siteUrl`, phone, email,
  opening hours, the single location (+ Google Maps link), social accounts, genuine reviews, photography paths, `deliveryFee`.
  Set `previewMode: false` to remove the "sample content" banner.
- **`src/data/menu.js`** — categories, dishes, descriptions and **prices (all current prices are placeholders)**.
  Flags `signature` + `bestSeller` feed "Our Recommendations" (first signature dish is featured); `chefPick` feeds "Chef Recommendations".

Photos: put files in `public/images/` and reference them (e.g. `'/images/hero.jpg'`). Any image left as `null`
renders a labelled placeholder. Add a 1200×630 `ogImage` for social sharing.

Interface wording for both languages is in `src/i18n/ui.js`.

## Structure

```
src/
  components/      Page sections (Hero, About, Menu, …) + Cart, CheckoutModal, WhatsAppButton
    ui/            Primitives: Media, DishCard, AddToCartButton, SectionHeading, Star, BrandIcon
  layouts/         MainLayout (SEO, fonts, global chrome)
  pages/           index (ar), en/index, 404
  scripts/         cartStore (state + localStorage), cart (UI), checkout (modal + WhatsApp), ui (nav, reveals)
  styles/          variables.css (design tokens), global.css
  data/            siteConfig.js, menu.js
  i18n/            ui.js (strings, price formatting)
```

## Ordering flow

Cart state (item ids + quantities only) persists in `localStorage` across pages and tabs; prices are always read
from `menu.js`. Checkout validates name, Saudi mobile number and address, then opens WhatsApp Click-to-Chat with a
pre-filled Arabic order message. **The customer must press Send in WhatsApp** — the site never claims the order was sent.

## Deploy

Import the repo in Vercel — the Astro preset is detected automatically (`vercel.json` adds long-term caching for
hashed assets). Remember to set `siteUrl` to the production domain first.

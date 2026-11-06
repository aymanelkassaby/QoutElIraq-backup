# قوت العراق — Qoot Al Iraq

Static website for a fine Iraqi restaurant in Saudi Arabia, built with **Astro** (SSG), plain CSS and vanilla JS.
Arabic (RTL) is served at `/`, English (LTR) at `/en/`. Orders are handed off to WhatsApp. The build is fully static
(no server code) and is hosted on Cloudflare Pages.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `http://localhost:4321`   |
| `npm run build`   | Production build to `dist/`             |
| `npm run preview` | Serve the built `dist/` locally         |

## Before launch — replace placeholders

Everything business-specific lives in two files:

- **`src/data/siteConfig.js`** — `whatsappNumber` (digits only, e.g. `9665XXXXXXXX`), `siteUrl`, phone, email,
  opening hours, the single location (+ Google Maps link), social accounts, photography paths, `deliveryFee`.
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
  pages/           index (ar), en/index, 404, menu, en/menu
  server/          google-reviews.js (parked reviews endpoint, not built — see Google reviews)
  scripts/         cartStore (state + localStorage), cart (UI), checkout (modal + WhatsApp), ui (nav, reveals), googleReviews
  styles/          variables.css (design tokens), global.css
  data/            siteConfig.js, menu.js
  i18n/            ui.js (strings, price formatting)
```

## Ordering flow

Cart state (item ids + quantities only) persists in `localStorage` across pages and tabs; prices are always read
from `menu.js`. Checkout validates name, Saudi mobile number and address, then opens WhatsApp Click-to-Chat with a
pre-filled Arabic order message. **The customer must press Send in WhatsApp** — the site never claims the order was sent.

## Google reviews

The reviews section loads live data from the Google Places API (New) through a server endpoint, so the API key never
reaches the browser. Google returns at most 5 reviews per place. The site is currently static, so the endpoint is
parked in `src/server/google-reviews.js` and the section is not on the page. To enable it: add the
`@astrojs/cloudflare` adapter, move the file back to `src/pages/api/`, add `<Reviews>` to `HomePage.astro`, then:

1. Google Cloud console → create a project → enable billing → enable **Places API (New)**.
2. Credentials → create an API key → restrict it to **Places API (New)** (API restriction).
3. Copy `.env.example` to `.env` and set `GOOGLE_MAPS_API_KEY`.
4. Run `node --env-file=.env tools/find-place-id.mjs`, check the name/address, and set `GOOGLE_PLACE_ID`.
5. In Cloudflare → the project → Settings → Variables and Secrets, add the same two variables as secrets.

Without them the section shows a "could not load" message and the "Read all reviews on Google" link still works.

## Deploy

Cloudflare Pages, connected to the GitHub repo (deploys on every push to `main`):

- Framework preset: **Astro** · Build command: `npm run build` · Output directory: `dist`
- Node version comes from `.node-version` (24).
- `public/_headers` sets long-term caching for hashed assets in `/_astro/`.

Remember to set `siteUrl` to the production domain first.

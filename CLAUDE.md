# Project brief — Qoot Al Iraq (قوت العراق)

Use this file as the starting context for any future work on this project.

## What this is

A premium marketing + ordering website for **Qoot Al Iraq**, a fine-dining **Iraqi restaurant in Saudi Arabia**.
Customers browse the menu, build a cart, and send their order to the restaurant through **WhatsApp**.
No online payment. The site itself is fully static (no server code). The Google reviews proxy is parked in
`src/server/google-reviews.js` (not built) until live reviews are enabled.
**Order receiver (decided 2026-12-05):** a separate ASP.NET Core + PostgreSQL API, repo `QootBackend` (cloned next to this one)
(GitHub `qooteliraq-boop/QoutElIraq-Backend-`), only *records* each checkout for a monthly report — no staff screen, no
order statuses. WhatsApp stays the way the order reaches the restaurant. See "Cart & ordering flow".

- Owner: the restaurant (GitHub `qooteliraq-boop`; all accounts are on the restaurant's own email). Handed over by the
  original developer on 2026-12-18. Discussion is mostly in Egyptian Arabic.
- Status: **in development, not launched.** Business data (prices, address, photos, phone numbers)
  are clearly labelled placeholders. Reviews are real, loaded live from Google. Launch is still far away.
- Repo: GitHub `qooteliraq-boop/QoutElIraq` (private), branch `main`. A push to `main` deploys the site.

## Tech stack (do not change without asking)

- **Astro 7** static site generation (`output: 'static'`), plain **HTML + CSS + vanilla JS**.
- **No adapter** (plain static build → `dist/`). To enable live reviews later: add `@astrojs/cloudflare` and move the endpoint
  back to `src/pages/api/`. Server secrets use `astro:env` (`envField` schema in `astro.config.mjs`).
- Icons: **`@lucide/astro`** imported per icon, e.g. `import Plus from '@lucide/astro/icons/plus'`.
  Lucide has no brand logos → WhatsApp / Instagram / TikTok / Snapchat / X are custom SVGs in `src/components/ui/BrandIcon.astro`.
- Fonts (Google Fonts): **Amiri** (Arabic display), **Cormorant Garamond** (Latin display), **IBM Plex Sans Arabic** (body).
- Hosting: **Cloudflare Pages** (free plan), Git integration from GitHub `qooteliraq-boop/QoutElIraq`. Build `npm run build`,
  output `dist`, Node from `.node-version`; `public/_headers` = immutable cache for `/_astro/*`.
- **Not allowed:** React, Vue, Angular, Tailwind, Bootstrap, or a database / backend inside this site.
  The only backend is the separate order receiver (QootBackend, approved by the owner 2026-12-05).
  Google Maps Platform (Places API) is the only paid service, used for reviews.

## Commands

```bash
npm install
npm run dev        # dev server
npm run build      # production build → dist/  (must pass before any work is considered done)
npm run preview    # serve dist/ locally
```

Only one `astro dev` per project can run: if the user's own server is up (usually :4321), use it instead of starting another.
`.claude/launch.json` defines `astro-dev` (port 4322) and `astro-preview` (port 4321, serves `dist/`).

## Languages & routing

- Arabic (RTL) is the default at `/`; English (LTR) at `/en/`. Astro i18n, `prefixDefaultLocale: false`.
- Both pages render the same `src/components/HomePage.astro` with a `lang` prop (`'ar' | 'en'`).
- Dedicated menu page at `/menu/` and `/en/menu/` (`src/components/MenuPage.astro` → `Menu.astro`). Each category is a section
  whose id is the category id, so `/menu/#grills` opens the grills (works on direct links and refresh).
  Build paths with `pagePath(lang, page)` / `menuUrl(lang, categoryId)` from `src/i18n/ui.js`; never hard-code them.
  Navbar/Footer link landing sections as `<home>#section` so they work from the menu page too.
- **All UI wording** lives in `src/i18n/ui.js` (`useTranslations(lang)`, `formatPrice`). Never hard-code text in components.
- Use **logical CSS properties** (`margin-inline`, `inset-inline-start`, …) so layouts flip correctly in RTL.
  Physical `left`/`right` is used only for the two floating buttons, which must stay fixed on the same screen side.

## Design system

- Mood: luxurious, warm, traditional Iraqi / Baghdadi hospitality. Dark burgundy backgrounds, ivory text, muted gold accents,
  eight-point-star ornaments, arched image frames, subtle geometric patterns.
- Palette: **burgundy, ivory, muted gold only.** Avoid bright red, pink, purple, heavy gradients, generic Bootstrap look.
- **Every design value is a CSS variable** in `src/styles/variables.css` (colours, fonts, fluid type scale, spacing, radius,
  shadows, motion, z-index, nav height). Shared primitives (buttons, inputs, sections, reveal animation) are in `src/styles/global.css`.
- Mobile-first; tested at 375px with no horizontal overflow. Respects `prefers-reduced-motion`.

## Page sections (in order, `src/components/`)

Navbar → Hero → About → Recommendations ("ترشيحاتنا ليك": featured dish + cards) → MenuCategories (one card per category →
`/menu/#<id>`; no dishes on the landing page) →
ChefRecommendations → Gallery → Location (one branch only) → Reviews (live Google reviews) → Instagram → Footer.
Global chrome: `WhatsAppButton` (floating, bottom-left, burgundy), `Cart` (drawer + floating cart button, bottom-right),
`CheckoutModal`. UI primitives in `src/components/ui/` (Media, DishCard, AddToCartButton, SectionHeading, Star, BrandIcon).
`Media.astro` shows the real `<img>` when a path is set, otherwise a labelled placeholder.

## Content / data (single source of truth)

| What | File |
|---|---|
| Real menu (from the new 14-page «المنيو لجديد .pdf», 2026-11-11; the old «منيو مطعم قوت العراق.pdf» is in `media/menu-photos/`): 11 categories, 78 items, exact Arabic names, prices (SAR), sizes (`size.<id>` labels in ui.js), printed notes, images | `src/data/menu.js` |
| Photos extracted from the printed menu, brand-treated (generated) | `src/data/menu-photos.js` |
| WhatsApp number, site URL, contact, hours, social, the single `location`, `googleMapsUrl`, photos, delivery fee, `previewMode` | `src/data/siteConfig.js` |
| Interface text (both languages) | `src/i18n/ui.js` |
| Photo registry (AVIF + WebP at 600/800/1920w; referenced as `photos.<key>` from menu.js / siteConfig.js) | `src/data/images.js` |
| Image files | `public/images/{menu,categories,gallery}/<name>-<w>w.{avif,webp}` |

## Cart & ordering flow

- `src/scripts/cartStore.js`: state saved in `localStorage` key `qoot-cart-v2` as `{ cartKey: qty }` only — the key is the item id,
  or `itemId:sizeId` for sized items (`orderables` in menu.js);
  prices are always read from `menu.js`. Synced across tabs.
- `src/scripts/cart.js`: add / increase / decrease / remove, item count, subtotal, delivery, total; drawer UI (native `<dialog>`).
- `src/scripts/checkout.js`: 2-step modal — (1) review order with editable quantities, (2) name, Saudi mobile, address, optional notes
  with validation. Phone accepts Arabic-Indic digits and normalises to `+9665XXXXXXXX`.
  On confirm it builds a formatted **Arabic** order message and opens `wa.me/<number>?text=…`, then shows a step-3 screen
  telling the customer to press **Send** in WhatsApp (with a "reopen WhatsApp" link).
  When `PUBLIC_ORDERS_API_URL` is set (`src/data/orders-config.js`), the same submit also posts a copy to the receiver
  (`POST /api/v1/orders`, JSON as `text/plain`, `keepalive`, fire-and-forget: never awaited, never blocks WhatsApp) with a new
  `clientRequestId`, cart keys + quantities only (no prices), and the visit's marketing source (sessionStorage `qoot-source`:
  `utm_source` or referrer name). The message then starts with `رقم الطلب: XXXX-XXXX` (first 8 chars of that id).
  Empty variable = checkout behaves exactly as before. After any menu/price change, re-export the receiver's price list:
  `node tools/export-menu.mjs ../QoutElIraq` in QootBackend, then redeploy it (else new items are rejected and not recorded).
- `src/scripts/ui.js`: header scroll state, mobile nav, scroll reveal, active-section highlighting.

## Google reviews

- Listing (verified): **مطعم قوت العراق**, Arafat Rd, Ad Dar Al Baida, Riyadh 14518 — Maps CID `17873095313229866353`,
  knowledge-graph id `/g/11y8skvcsn`. `siteConfig.googleMapsUrl` points to it.
- `src/server/google-reviews.js` (parked; as a route it lives at `src/pages/api/google-reviews.js`, `prerender = false`, needs an adapter): calls Places API (New) Place Details with
  `GOOGLE_MAPS_API_KEY` + `GOOGLE_PLACE_ID` (server env vars, see `.env.example`), returns rating, count, reviews-page URL and
  **max 5 reviews chosen by Google**. Responds `503 not_configured` / `502 upstream`; `Cache-Control: no-store` (no caching of Google content).
- `src/components/Reviews.astro` + `src/scripts/googleReviews.js`: lazy-fetches when the section nears the viewport;
  loading skeleton, empty and error states; shows original review text unedited, author name/photo/link, per-review Google Maps link,
  "Google Maps" text attribution, "Read All Reviews on Google" button.
- `tools/find-place-id.mjs`: one-off Text Search helper to get the Place ID (`node --env-file=.env tools/find-place-id.mjs`).
- Never add hand-written or invented reviews.

## Hard rules

1. **Never invent business information** — prices, branch addresses, phone numbers, hours, reviews. Use clearly labelled placeholders.
2. **Never claim the order was sent automatically.** The customer must press Send inside WhatsApp.
3. Google Maps links only when a real address exists.
4. Don't overwrite existing files without reading them first.
5. Keep the WhatsApp number configured in one place (`siteConfig.whatsappNumber`).
6. Run `npm run build` and verify in the browser (Arabic + English, desktop + mobile) before calling a change done.
7. Commit / push only when asked.

## Before launch (open items)

- `siteConfig.whatsappNumber` set; `previewMode` is now false (banner off, 2026-11-10).
- Real menu & prices, address + Maps link, hours, contact, social accounts.
- Google Cloud project with billing + Places API (New), restricted API key; set `GOOGLE_MAPS_API_KEY` and `GOOGLE_PLACE_ID` as Cloudflare secrets.
- Real photography in `public/images/` + a 1200×630 `ogImage`.
- Push to GitHub, connect Cloudflare Pages, register the domain in the restaurant owner's name.
- Deploy the order receiver (QootBackend `docs/DEPLOY.md`), then set `PUBLIC_ORDERS_API_URL` in Cloudflare Pages and redeploy.
  Decide how long customer personal data is kept there (PDPL). Monthly report + cleanup: `src/Qoot.Tools` there (see its README).
- Possible later: a git-based CMS (e.g. Decap CMS) so non-technical staff can edit the menu without a backend.

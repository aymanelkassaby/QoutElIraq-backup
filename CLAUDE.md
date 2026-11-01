# Project brief — Qout Al Iraq (قوت العراق)

Use this file as the starting context for any future work on this project.

## What this is

A premium marketing + ordering website for **Qout Al Iraq**, a fine-dining **Iraqi restaurant in Saudi Arabia**.
Customers browse the menu, build a cart, and send their order to the restaurant through **WhatsApp**.
There is no backend, no database and no online payment.

- Owner / developer: Ayman (GitHub `ayman-elkassabyy`). Communicates mostly in Egyptian Arabic.
- Status: **in development, not launched.** All business data (prices, address, reviews, photos, phone numbers)
  are clearly labelled placeholders. Launch is still far away.
- Local path: `C:\Users\ayman\QoutElIraq` (git initialised, no commits / no GitHub remote yet).

## Tech stack (do not change without asking)

- **Astro 7** static site generation (`output: 'static'`), plain **HTML + CSS + vanilla JS**.
- Icons: **`@lucide/astro`** imported per icon, e.g. `import Plus from '@lucide/astro/icons/plus'`.
  Lucide has no brand logos → WhatsApp / Instagram / TikTok / Snapchat / X are custom SVGs in `src/components/ui/BrandIcon.astro`.
- Fonts (Google Fonts): **Amiri** (Arabic display), **Cormorant Garamond** (Latin display), **IBM Plex Sans Arabic** (body).
- Hosting target: **Vercel** (`vercel.json`: clean URLs, immutable cache for `/_astro/*`).
- **Not allowed:** React, Vue, Angular, Tailwind, Bootstrap, any backend, database, or paid service.

## Commands

```bash
npm install
npm run dev        # dev server
npm run build      # production build → dist/  (must pass before any work is considered done)
npm run preview    # serve the production build
```

`.claude/launch.json` defines `astro-dev` (port 4322) and `astro-preview`.

## Languages & routing

- Arabic (RTL) is the default at `/`; English (LTR) at `/en/`. Astro i18n, `prefixDefaultLocale: false`.
- Both pages render the same `src/components/HomePage.astro` with a `lang` prop (`'ar' | 'en'`).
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

Navbar → Hero → About → Recommendations ("ترشيحاتنا ليك": featured dish + cards) → Menu (filterable, add-to-cart) →
ChefRecommendations → Gallery → Location (one branch only) → Reviews → Instagram → Footer.
Global chrome: `WhatsAppButton` (floating, bottom-left, burgundy), `Cart` (drawer + floating cart button, bottom-right),
`CheckoutModal`. UI primitives in `src/components/ui/` (Media, DishCard, AddToCartButton, SectionHeading, Star, BrandIcon).
`Media.astro` shows the real `<img>` when a path is set, otherwise a labelled placeholder.

## Content / data (single source of truth)

| What | File |
|---|---|
| Menu categories, dishes (ar/en), descriptions, prices (SAR), flags `signature` / `bestSeller` / `chefPick`, images | `src/data/menu.js` |
| WhatsApp number, site URL, contact, hours, social, the single `location`, reviews, photos, delivery fee, `previewMode` | `src/data/siteConfig.js` |
| Interface text (both languages) | `src/i18n/ui.js` |
| Image files | `public/images/` |

## Cart & ordering flow

- `src/scripts/cartStore.js`: state saved in `localStorage` key `qout-cart-v1` as `{ itemId: qty }` only;
  prices are always read from `menu.js`. Synced across tabs.
- `src/scripts/cart.js`: add / increase / decrease / remove, item count, subtotal, delivery, total; drawer UI (native `<dialog>`).
- `src/scripts/checkout.js`: 2-step modal — (1) review order with editable quantities, (2) name, Saudi mobile, address, optional notes
  with validation. Phone accepts Arabic-Indic digits and normalises to `+9665XXXXXXXX`.
  On confirm it builds a formatted **Arabic** order message and opens `wa.me/<number>?text=…`, then shows a step-3 screen
  telling the customer to press **Send** in WhatsApp (with a "reopen WhatsApp" link).
- `src/scripts/ui.js`: header scroll state, mobile nav, scroll reveal, active-section highlighting.

## Hard rules

1. **Never invent business information** — prices, branch addresses, phone numbers, hours, reviews. Use clearly labelled placeholders.
2. **Never claim the order was sent automatically.** The customer must press Send inside WhatsApp.
3. Google Maps links only when a real address exists.
4. Don't overwrite existing files without reading them first.
5. Keep the WhatsApp number configured in one place (`siteConfig.whatsappNumber`).
6. Run `npm run build` and verify in the browser (Arabic + English, desktop + mobile) before calling a change done.
7. Commit / push only when asked.

## Before launch (open items)

- `siteConfig.whatsappNumber` (currently empty), `siteUrl` (currently `https://www.example.com`), `previewMode: false`.
- Real menu & prices, address + Maps link, hours, contact, social accounts, genuine reviews.
- Real photography in `public/images/` + a 1200×630 `ogImage`.
- Create GitHub repo, connect Vercel, register the domain in the restaurant owner's name.
- Possible later: a git-based CMS (e.g. Decap CMS) so non-technical staff can edit the menu without a backend.

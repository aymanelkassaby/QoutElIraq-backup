// @ts-check
import { defineConfig, envField } from 'astro/config';
import { siteConfig } from './src/data/siteConfig.js';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: siteConfig.siteUrl,
  // Fully static build → dist/, hosted on Cloudflare Pages (no adapter, no server code).
  // The Google reviews endpoint is parked in src/server/google-reviews.js until live reviews are enabled:
  // then add @astrojs/cloudflare and move it back to src/pages/api/.
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
  env: {
    schema: {
      // Server-only secrets: read at runtime, never bundled into client code.
      GOOGLE_MAPS_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      GOOGLE_PLACE_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Analytics (see ANALYTICS-SETUP-GUIDE.md). Public IDs, baked in at build time — set them in
      // Cloudflare Pages → Settings → Variables. Empty = that tool is not loaded at all.
      // GA4 is configured inside the GTM container, so there is no separate GA4 ID here (no double page views).
      PUBLIC_GTM_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_CLARITY_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      // Order receiver (QootBackend) base URL, e.g. https://api.qootaliraq.com — see src/data/orders-config.js.
      // Empty = checkout works exactly as before (WhatsApp only, nothing recorded).
      PUBLIC_ORDERS_API_URL: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});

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
  // Server-only secrets: read at runtime, never bundled into client code.
  env: {
    schema: {
      GOOGLE_MAPS_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      GOOGLE_PLACE_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});

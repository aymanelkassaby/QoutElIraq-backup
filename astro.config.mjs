// @ts-check
import { defineConfig } from 'astro/config';
import { siteConfig } from './src/data/siteConfig.js';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: siteConfig.siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
});

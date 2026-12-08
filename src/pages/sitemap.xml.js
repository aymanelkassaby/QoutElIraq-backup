/**
 * XML sitemap → /sitemap.xml (generated once at build time; the site stays fully static).
 *
 * Tells Google which public pages exist and which Arabic / English page belong together.
 * Each page lists every language version as an `xhtml:link` alternate — the same pairs as the
 * hreflang tags in MainLayout.astro. Add a new page here when one is added to the site.
 * The 404 page is left out on purpose: it is not a page we want in search results.
 */
import { siteConfig } from '../data/siteConfig.js';
import { locales, pagePath } from '../i18n/ui.js';

// Public pages of the site (the names pagePath() understands).
const pages = ['home', 'menu', 'allergens'];

export function GET({ site }) {
  const base = site ?? new URL(siteConfig.siteUrl);
  const url = (lang, page) => new URL(pagePath(lang, page), base).href;
  const langs = Object.keys(locales); // ['ar', 'en']

  const entries = pages.flatMap((page) =>
    langs.map((lang) => {
      const alternates = langs
        .map((code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${url(code, page)}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${url('ar', page)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${url(lang, page)}</loc>\n${alternates}\n  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

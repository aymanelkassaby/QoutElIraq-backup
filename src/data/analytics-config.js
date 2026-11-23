/**
 * Analytics IDs — the only place they are read. Set PUBLIC_GTM_ID / PUBLIC_CLARITY_ID in Cloudflare Pages
 * (or a local .env); see ANALYTICS-SETUP-GUIDE.md. A missing or malformed ID switches that tool off.
 * GA4 has no ID here on purpose: it is configured inside the GTM container (one page_view, no duplicates).
 */
import { PUBLIC_GTM_ID, PUBLIC_CLARITY_ID } from 'astro:env/client';

const clean = (value, pattern) => {
  const v = (value ?? '').trim();
  return pattern.test(v) ? v : '';
};

export const analyticsConfig = {
  gtmId: clean(PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/),
  clarityId: clean(PUBLIC_CLARITY_ID, /^[a-z0-9]+$/i),
};

/** True when at least one tool is configured — drives the loader, the consent banner and the footer link. */
export const analyticsEnabled = Boolean(analyticsConfig.gtmId || analyticsConfig.clarityId);

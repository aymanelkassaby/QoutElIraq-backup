/**
 * Order receiver (the separate QootBackend API) — the only place its address is read.
 * Set PUBLIC_ORDERS_API_URL in Cloudflare Pages (or a local .env), e.g. https://api.qootaliraq.com
 *
 * The receiver only records each checkout for monthly reports. WhatsApp stays the way the order reaches
 * the restaurant: the customer still presses Send there. Empty or malformed URL = nothing is recorded
 * and checkout behaves exactly as before.
 */
import { PUBLIC_ORDERS_API_URL } from 'astro:env/client';

const clean = (value) => {
  const v = (value ?? '').trim().replace(/\/+$/, '');
  // https only, except a local backend during development.
  return /^https:\/\/[^\s/]+$/.test(v) || /^http:\/\/localhost(:\d+)?$/.test(v) ? v : '';
};

export const ordersApiUrl = clean(PUBLIC_ORDERS_API_URL);

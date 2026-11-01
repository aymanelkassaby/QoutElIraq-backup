/**
 * Cart state — a tiny observable store persisted in localStorage.
 *
 * Only item ids and quantities are stored; names and prices are always read
 * from data/menu.js so stale or edited storage can never change a price.
 * State survives page navigation and stays in sync across open tabs.
 */
import { menuById } from '../data/menu.js';
import { siteConfig } from '../data/siteConfig.js';

const STORAGE_KEY = 'qout-cart-v1';
const MAX_QTY = 99;
const events = new EventTarget();

function sanitize(raw) {
  const clean = {};
  if (raw && typeof raw === 'object') {
    for (const [id, qty] of Object.entries(raw)) {
      const n = Math.floor(Number(qty));
      if (menuById[id] && n > 0) clean[id] = Math.min(n, MAX_QTY);
    }
  }
  return clean;
}

function load() {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
  } catch {
    return {};
  }
}

let state = load();

function commit(change) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable (private mode) — cart still works for this page */
  }
  events.dispatchEvent(new CustomEvent('change', { detail: change }));
}

window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY) return;
  state = load();
  events.dispatchEvent(new CustomEvent('change', { detail: { type: 'sync' } }));
});

export const cart = {
  /** @returns {{ id: string, item: object, qty: number, lineTotal: number }[]} */
  lines() {
    return Object.entries(state).map(([id, qty]) => {
      const item = menuById[id];
      return { id, item, qty, lineTotal: item.price * qty };
    });
  },

  qty(id) {
    return state[id] ?? 0;
  },

  count() {
    return Object.values(state).reduce((sum, q) => sum + q, 0);
  },

  subtotal() {
    return this.lines().reduce((sum, l) => sum + l.lineTotal, 0);
  },

  /** Delivery fee in SAR, or null when it is confirmed on WhatsApp. */
  deliveryFee() {
    return typeof siteConfig.deliveryFee === 'number' ? siteConfig.deliveryFee : null;
  },

  total() {
    return this.subtotal() + (this.deliveryFee() ?? 0);
  },

  add(id, amount = 1) {
    if (!menuById[id]) return;
    state[id] = Math.min((state[id] ?? 0) + amount, MAX_QTY);
    commit({ type: 'add', id });
  },

  setQty(id, qty) {
    const n = Math.floor(Number(qty));
    if (!menuById[id]) return;
    if (n <= 0) delete state[id];
    else state[id] = Math.min(n, MAX_QTY);
    commit({ type: n <= 0 ? 'remove' : 'update', id });
  },

  increment(id) {
    this.setQty(id, this.qty(id) + 1);
  },

  decrement(id) {
    this.setQty(id, this.qty(id) - 1);
  },

  remove(id) {
    this.setQty(id, 0);
  },

  clear() {
    state = {};
    commit({ type: 'clear' });
  },

  subscribe(fn) {
    const handler = (e) => fn(e.detail);
    events.addEventListener('change', handler);
    return () => events.removeEventListener('change', handler);
  },
};

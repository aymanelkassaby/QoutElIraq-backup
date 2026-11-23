/**
 * Site events → window.dataLayer (Google Tag Manager forwards them to GA4). Full list: ANALYTICS-SETUP-GUIDE.md.
 *
 * Privacy: only menu data (item id/name/category/price), cart totals and step names are ever sent.
 * Nothing typed into the checkout form (name, phone, address, notes) is read here, and no purchase event exists:
 * opening WhatsApp is not a confirmed order.
 *
 * Does nothing unless Analytics.astro set up window.qootConsent (i.e. an analytics ID is configured).
 * Events pushed before the visitor accepts stay in the page's dataLayer and are only sent if GTM is loaded
 * after consent on the same page; on decline nothing is ever sent.
 */
import { cart } from './cartStore.js';
import { orderables, categories, menuItems, priceFrom } from '../data/menu.js';
import { getDictionary } from '../i18n/ui.js';

const CURRENCY = 'SAR';
const enabled = typeof window.qootConsent === 'object';
const en = getDictionary('en'); // report names in English on both language versions, so they group together
const categoryName = Object.fromEntries(categories.map((c) => [c.id, c.name.en]));

function push(event, params = {}) {
  if (!enabled) return;
  window.dataLayer = window.dataLayer || [];
  if (params.ecommerce) window.dataLayer.push({ ecommerce: null }); // GA4: clear the previous ecommerce object
  window.dataLayer.push({ event, ...params });
}

/** GA4 item from a cart key (`itemId`, `itemId:sizeId`, `itemId:sizeId+addonId`). */
function toItem(key, quantity = 1) {
  const o = orderables[key];
  if (!o) return null;
  const variant = [o.size && (en[`size.${o.size}`] ?? o.size), ...(o.addons ?? []).map((a) => en[`addon.${a.id}`] ?? a.id)]
    .filter(Boolean)
    .join(' + ');
  return {
    item_id: o.item.id,
    item_name: o.item.name.en,
    item_category: categoryName[o.item.category],
    ...(variant && { item_variant: variant }),
    price: o.price,
    quantity,
  };
}

const cartEcommerce = () => ({
  currency: CURRENCY,
  value: cart.subtotal(),
  items: cart.lines().map((l) => toItem(l.id, l.qty)).filter(Boolean),
});

/** Non-identifying cart summary for the checkout / WhatsApp events. */
const cartSummary = () => ({
  currency: CURRENCY,
  value: cart.subtotal(),
  items_count: cart.count(),
  products_count: cart.lines().length,
});

if (enabled) {
  /* ── Menu ─────────────────────────────────────────── */
  const menuNav = document.querySelector('[data-menu-nav]');
  if (menuNav) {
    push('menu_view');

    // view_item_list once per category section, when it sits across the middle of the screen for 1 s
    // (sections are often taller than the viewport, so a visibility ratio would never be reached; the delay
    // skips sections the page only scrolls past, e.g. after tapping a category chip)
    const seen = new Set();
    const timers = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (seen.has(id)) continue;
          if (!e.isIntersecting) {
            clearTimeout(timers.get(id));
            continue;
          }
          timers.set(id, setTimeout(() => viewList(e.target), 1000));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    const viewList = (section) => {
      const id = section.id;
      if (seen.has(id)) return;
      seen.add(id);
      io.unobserve(section);
      push('view_item_list', {
        ecommerce: {
          item_list_id: id,
          item_list_name: categoryName[id],
          items: menuItems
            .filter((i) => i.category === id)
            .map((i, index) => ({ item_id: i.id, item_name: i.name.en, item_category: categoryName[id], price: priceFrom(i), index })),
        },
      });
    };
    categories.forEach((c) => {
      const section = document.getElementById(c.id);
      if (section) io.observe(section);
    });
  }

  document.addEventListener('click', (e) => {
    const el = e.target instanceof Element ? e.target : null;
    if (!el) return;

    // Category chips on the menu page, category cards on the landing page
    const chip = el.closest('[data-menu-link]');
    const card = el.closest('.cat-card');
    if (chip || card) {
      const id = chip ? chip.dataset.menuLink : new URL(card.href).hash.slice(1);
      push('menu_category_click', { menu_category: categoryName[id] ?? id, link_location: chip ? 'menu_nav' : 'home_cards' });
    }

    // Cart drawer opened
    if (el.closest('[data-cart-open]') && cart.count() > 0) push('view_cart', { ecommerce: cartEcommerce() });

    // WhatsApp links: «reopen» on the order-sent screen vs. plain contact links (floating button, footer)
    if (el.closest('[data-wa-reopen]')) {
      push('whatsapp_redirect', { ...cartSummary(), redirect_method: 'reopen' });
    } else if (el.closest('a[href^="https://wa.me/"]')) {
      push('whatsapp_contact_click', { link_location: el.closest('.wa-float') ? 'floating_button' : el.closest('footer') ? 'footer' : 'page' });
    }
  });

  /* ── Cart: add / remove, from the store's own changes ──
     Covers every path (size buttons, + / − / remove in the drawer and the checkout review) without touching cart.js.
     Emptying the cart ("clear", or after an order) and other-tab syncs are not counted as removals. */
  let snapshot = Object.fromEntries(cart.lines().map((l) => [l.id, l.qty]));
  cart.subscribe((change) => {
    const before = snapshot;
    snapshot = Object.fromEntries(cart.lines().map((l) => [l.id, l.qty]));
    if (!change || change.type === 'sync' || change.type === 'clear' || !change.id) return;
    const delta = (snapshot[change.id] ?? 0) - (before[change.id] ?? 0);
    if (!delta) return;
    const item = toItem(change.id, Math.abs(delta));
    if (!item) return;
    push(delta > 0 ? 'add_to_cart' : 'remove_from_cart', {
      ecommerce: { currency: CURRENCY, value: item.price * item.quantity, items: [item] },
    });
  });

  /* ── Checkout funnel (signals dispatched by checkout.js) ── */
  let formStarted = false;
  window.addEventListener('checkout:open', () => {
    if (cart.count() === 0) return;
    formStarted = false;
    push('begin_checkout', { ecommerce: cartEcommerce() });
  });
  window.addEventListener('checkout:step', (e) => {
    // Step 1 = order review, 2 = details form, 3 = "press Send in WhatsApp". Leaving step 1 forward = order reviewed.
    if (e.detail?.step === 2) push('checkout_review', cartSummary());
  });
  // First real interaction with the details form (`input`/`change`, not focus: step 2 auto-focuses the name field)
  const form = document.querySelector('[data-checkout-form]');
  const onFormStart = () => {
    if (formStarted) return;
    formStarted = true;
    push('checkout_form_start');
  };
  form?.addEventListener('input', onFormStart);
  form?.addEventListener('change', onFormStart);
  window.addEventListener('checkout:invalid', (e) => {
    // Field *names* only (e.g. "phone", "naPostal") — never what was typed
    const fields = (e.detail?.fields ?? []).filter(Boolean);
    push('checkout_validation_error', { error_fields: fields.join(','), error_count: fields.length });
  });
  window.addEventListener('checkout:whatsapp', (e) => {
    push('checkout_form_submit', { address_type: e.detail?.addressType === 'national' ? 'national_address' : 'free_text' });
    push('whatsapp_order_click', cartSummary());
  });
  window.addEventListener('checkout:redirect', (e) => {
    push('whatsapp_redirect', { ...cartSummary(), redirect_method: e.detail?.method ?? 'unknown' });
  });
}

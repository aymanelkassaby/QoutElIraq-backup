/**
 * Cart UI — add-to-cart buttons, counters, drawer and shared line rendering.
 */
import { cart } from './cartStore.js';
import { getDictionary, formatPrice, formatPriceHtml } from '../i18n/ui.js';

const lang = document.documentElement.dataset.lang === 'en' ? 'en' : 'ar';
const dict = getDictionary(lang);
const fmt = (n) => formatPrice(n, lang); // plain text (aria labels)
const money = (n) => formatPriceHtml(n, lang); // displayed amount with the Riyal symbol
const tpl = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

const drawer = document.querySelector('[data-cart-drawer]');
const lineTemplate = document.getElementById('tpl-cart-line');

/* ── Overlay bookkeeping (shared with checkout) ───────── */
export function syncOverlayState() {
  const anyOpen = !!document.querySelector('dialog[open]');
  document.body.classList.toggle('has-overlay', anyOpen);
  document.body.classList.toggle('is-locked', anyOpen);
}

/** Opens a <dialog> as modal and closes it when the backdrop is clicked. */
export function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  syncOverlayState();
}

document.querySelectorAll('dialog').forEach((d) => {
  d.addEventListener('close', syncOverlayState);
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close(); // click on the backdrop
  });
});

/** Dish name with its size and extras, e.g. "حمص — كبير" / "ساندويتش كباب لحم — كبير + إضافة سيخ". */
export function lineName(item, size, l = lang, addons = []) {
  const d = getDictionary(l);
  const base = size ? `${item.name[l]} — ${d[`size.${size}`] ?? size}` : item.name[l];
  return addons.reduce((s, a) => `${s} + ${d[`addon.${a.id}`] ?? a.id}`, base);
}

/* ── Line items (keyed so focus survives updates) ────── */
export function renderLines(list) {
  if (!list || !lineTemplate) return;
  const lines = cart.lines();
  const ids = new Set(lines.map((l) => l.id));

  list.querySelectorAll('.cart-line').forEach((li) => {
    if (!ids.has(li.dataset.id)) li.remove();
  });

  lines.forEach(({ id, item, size, addons, price, qty, lineTotal }) => {
    let li = list.querySelector(`.cart-line[data-id="${CSS.escape(id)}"]`);
    if (!li) {
      li = lineTemplate.content.firstElementChild.cloneNode(true);
      li.dataset.id = id;
      const name = lineName(item, size, lang, addons);
      const tbd = addons.some((a) => a.price === null);
      li.querySelector('[data-name]').textContent = tbd ? `${name} (${dict['addon.priceTbd']})` : name;
      li.querySelector('.qty').setAttribute('aria-label', name);
      li.querySelector('[data-action="remove"]').setAttribute('aria-label', `${dict['cart.remove']}: ${name}`);
      list.append(li);
    }
    li.querySelector('[data-unit]').innerHTML = money(price);
    li.querySelector('[data-qty]').textContent = String(qty);
    li.querySelector('[data-total]').innerHTML = money(lineTotal);
  });
}

/** Wires +/−/remove buttons inside a line list. */
export function bindLineActions(list) {
  list?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    const li = btn?.closest('.cart-line');
    if (!btn || !li) return;
    const { id } = li.dataset;
    const action = btn.dataset.action;
    if (action === 'inc') cart.increment(id);
    if (action === 'dec') cart.decrement(id);
    if (action === 'remove') cart.remove(id);
    // If the line disappeared, keep keyboard focus inside the dialog.
    if (!btn.isConnected) {
      const next = list.querySelector('.qty__btn') ?? list.closest('dialog')?.querySelector('[data-cart-close], [data-checkout-close]');
      next?.focus();
    }
  });
}

/* ── Global counters & totals ────────────────────────── */
function renderSummary(change) {
  const count = cart.count();
  const fee = cart.deliveryFee();

  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(count);
    if (el.closest('.cart-fab')) return;
    el.hidden = count === 0;
    if (change?.type === 'add') {
      el.classList.remove('is-bumped');
      void el.offsetWidth; // restart animation
      el.classList.add('is-bumped');
    }
  });

  document.querySelectorAll('[data-cart-subtotal]').forEach((el) => (el.innerHTML = money(cart.subtotal())));
  document.querySelectorAll('[data-cart-delivery]').forEach((el) => {
    if (fee === null) el.textContent = dict['cart.deliveryTbd'];
    else el.innerHTML = money(fee);
  });
  document.querySelectorAll('[data-cart-total]').forEach((el) => (el.innerHTML = money(cart.total())));

  const itemsLabel = document.querySelector('[data-cart-items-label]');
  if (itemsLabel) itemsLabel.textContent = count ? tpl(itemsLabel.dataset.template, { count }) : '';

  const fab = document.querySelector('[data-cart-fab]');
  if (fab) {
    fab.hidden = count === 0;
    fab.setAttribute('aria-label', `${dict['cart.open']} — ${count} — ${fmt(cart.total())}`);
  }

  document.querySelectorAll('[data-qty-for]').forEach((el) => {
    const q = cart.itemQty(el.dataset.qtyFor);
    el.hidden = q === 0;
    el.textContent = q ? tpl(el.dataset.template, { qty: q }) : '';
  });

  // Drawer contents
  const empty = count === 0;
  document.querySelector('[data-cart-empty]')?.toggleAttribute('hidden', !empty);
  document.querySelector('[data-cart-summary]')?.toggleAttribute('hidden', empty);
  renderLines(document.querySelector('[data-cart-lines]'));
}

/* ── Accessible announcements ────────────────────────── */
const live = document.createElement('p');
live.className = 'visually-hidden';
live.setAttribute('role', 'status');
live.setAttribute('aria-live', 'polite');
document.body.append(live);

function announce(msg) {
  live.textContent = '';
  requestAnimationFrame(() => (live.textContent = msg));
}

/* ── Event wiring ────────────────────────────────────── */
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-to-cart]');
  if (addBtn) {
    // ticked optional extras (e.g. «إضافة سيخ») of the same dish turn the key into `<key>+<addonId>`
    const extra = addBtn.closest('[data-addons-scope]')?.querySelector('[data-addon]:checked')?.value;
    const id = extra ? `${addBtn.dataset.addToCart}+${extra}` : addBtn.dataset.addToCart;
    cart.add(id);
    const label = addBtn.querySelector('[data-add-label]');
    if (label && addBtn._labelHtml === undefined) addBtn._labelHtml = label.innerHTML; // size · price with the Riyal symbol
    addBtn.classList.add('is-added');
    if (label) label.textContent = addBtn.dataset.labelAdded;
    clearTimeout(addBtn._t);
    addBtn._t = setTimeout(() => {
      addBtn.classList.remove('is-added');
      if (label) label.innerHTML = addBtn._labelHtml;
    }, 1400);
    announce(`${dict['menu.added']} — ${tpl(dict['menu.inCart'], { qty: cart.qty(id) })}`);
    return;
  }

  if (e.target.closest('[data-cart-open]')) {
    openDialog(drawer);
    return;
  }

  if (e.target.closest('[data-cart-close]')) {
    drawer?.close();
    return;
  }

  if (e.target.closest('[data-cart-clear]')) {
    cart.clear();
    return;
  }

  if (e.target.closest('[data-checkout-open]')) {
    drawer?.close();
    window.dispatchEvent(new CustomEvent('checkout:open'));
  }
});

bindLineActions(document.querySelector('[data-cart-lines]'));
cart.subscribe(renderSummary);
renderSummary();

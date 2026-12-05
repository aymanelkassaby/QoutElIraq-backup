/**
 * Checkout — two-step modal (review → details) that hands the order to WhatsApp.
 *
 * Nothing is sent automatically: we open WhatsApp Click-to-Chat with a
 * pre-written Arabic message and the customer presses "Send" themselves.
 *
 * When PUBLIC_ORDERS_API_URL is set, a copy of the order is also posted to the order receiver
 * (QootBackend) for monthly reports. That copy never blocks or replaces WhatsApp: it is sent in the
 * background, and if it fails the customer notices nothing.
 */
import { cart } from './cartStore.js';
import { renderLines, bindLineActions, openDialog, lineName } from './cart.js';
import { siteConfig, whatsappUrl } from '../data/siteConfig.js';
import { ordersApiUrl } from '../data/orders-config.js';
import { formatPrice } from '../i18n/ui.js';

/* ── Marketing source (first page of the visit) ───────
 * Kept for this browser tab only (sessionStorage): the utm_source tag, else the referring site's name.
 * Only a short label like "instagram" — no identifiers. Sent with the order for the monthly report. */
const SOURCE_KEY = 'qoot-source';
const KNOWN_SOURCES = [
  ['instagram', /(^|\.)instagram\.com$/],
  ['facebook', /(^|\.)(facebook\.com|fb\.com|fb\.me)$/],
  ['tiktok', /(^|\.)tiktok\.com$/],
  ['snapchat', /(^|\.)snapchat\.com$/],
  ['x', /(^|\.)(x\.com|twitter\.com|t\.co)$/],
  ['whatsapp', /(^|\.)(whatsapp\.com|wa\.me)$/],
  ['google', /(^|\.)google\.[a-z.]+$/],
  ['bing', /(^|\.)bing\.com$/],
];
const toSourceSlug = (s) => s.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 50);

function rememberSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    let source = toSourceSlug(new URLSearchParams(location.search).get('utm_source') ?? '');
    if (!source && document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host && host !== location.hostname) source = KNOWN_SOURCES.find(([, re]) => re.test(host))?.[0] ?? 'referral';
    }
    sessionStorage.setItem(SOURCE_KEY, source || 'direct');
  } catch {
    /* storage unavailable — the order is sent as "direct" */
  }
}
rememberSource();

function currentSource() {
  try {
    return sessionStorage.getItem(SOURCE_KEY) || 'direct';
  } catch {
    return 'direct';
  }
}

/** Random id for this checkout. The receiver uses it to ignore a duplicate of the same order. */
function newRequestId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Posts a copy of the order to the receiver, fire-and-forget.
 * - text/plain keeps it a "simple" request (no CORS preflight), so it is sent at once;
 * - keepalive lets it finish even if this page is replaced by WhatsApp a moment later.
 * The browser never sends prices: the receiver recomputes them from its own copy of the menu.
 */
function recordOrder(payload) {
  if (!ordersApiUrl) return;
  try {
    fetch(`${ordersApiUrl}/api/v1/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      keepalive: true,
      credentials: 'omit',
    }).catch(() => {
      /* receiver down or blocked — WhatsApp still carries the order */
    });
  } catch {
    /* same */
  }
}

const modal = document.querySelector('[data-checkout]');

if (modal) {
  const steps = modal.querySelectorAll('[data-step]');
  const stepper = modal.querySelectorAll('[data-stepper-step]');
  const lines = modal.querySelector('[data-checkout-lines]');
  const emptyMsg = modal.querySelector('[data-checkout-empty]');
  const nextBtn = modal.querySelector('[data-step-next]');
  const form = modal.querySelector('[data-checkout-form]');
  const reopen = modal.querySelector('[data-wa-reopen]');
  let current = 1;

  function goTo(step) {
    current = step;
    steps.forEach((s) => (s.hidden = Number(s.dataset.step) !== step));
    stepper.forEach((s) => {
      const n = Number(s.dataset.stepperStep);
      s.classList.toggle('is-current', n === step);
      s.classList.toggle('is-done', n < step || step === 3);
      if (n === step) s.setAttribute('aria-current', 'step');
      else s.removeAttribute('aria-current');
    });
    const target = step === 2 ? form.elements.name : modal.querySelector(`[data-step="${step}"] button, [data-step="${step}"] a`);
    target?.focus({ preventScroll: true });
    signal('checkout:step', { step });
  }

  /** Funnel signals for analytics.js — step numbers, field names and the address method only, never form values. */
  function signal(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail }));
  }

  function renderReview() {
    renderLines(lines);
    const empty = cart.count() === 0;
    emptyMsg.hidden = !empty;
    nextBtn.disabled = empty;
    // Cart emptied while on the details step → back to review.
    if (empty && current === 2) goTo(1);
  }

  bindLineActions(lines);
  cart.subscribe(renderReview);

  window.addEventListener('checkout:open', () => {
    if (cart.count() === 0) return;
    renderReview();
    openDialog(modal);
    goTo(1);
  });

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-checkout-close]')) modal.close();
    if (e.target.closest('[data-step-next]') && cart.count() > 0) goTo(2);
    if (e.target.closest('[data-step-back]')) goTo(1);
    if (e.target.closest('[data-checkout-finish]')) {
      cart.clear();
      form.reset();
      modal.close();
    }
  });

  /* ── Validation ───────────────────────────────────── */
  const toLatinDigits = (s) =>
    s.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0);

  /** Saudi mobile: 05XXXXXXXX, 5XXXXXXXX, +9665XXXXXXXX or 009665XXXXXXXX */
  function normalizePhone(raw) {
    const digits = toLatinDigits(raw).replace(/[\s\-().]/g, '');
    const m = digits.match(/^(?:\+966|00966|966|0)?(5\d{8})$/);
    return m ? `+966${m[1]}` : null;
  }

  const digits = (v) => toLatinDigits(v).replace(/\s/g, '');
  /** Short address (SPL): 4 letters + 4 digits, e.g. RRRD2929 */
  const normalizeShort = (v) => toLatinDigits(v).replace(/[\s-]/g, '').toUpperCase();

  const validators = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => normalizePhone(v) !== null,
    address: (v) => v.trim().length >= 8,
    // Saudi National Address — lengths from SPL (splonline.com.sa/national-address-1)
    naBuilding: (v) => /^\d{4}$/.test(digits(v)),
    naSecondary: (v) => /^\d{4}$/.test(digits(v)),
    naStreet: (v) => v.trim().length >= 2,
    naDistrict: (v) => v.trim().length >= 2,
    naCity: (v) => v.trim().length >= 2,
    naPostal: (v) => /^\d{5}$/.test(digits(v)),
    naShort: (v) => !v.trim() || /^[A-Z]{4}\d{4}$/.test(normalizeShort(v)),
  };

  /* ── Address method (traditional ↔ National Address) ─ */
  const groups = form.querySelectorAll('[data-addr-group]');
  const addrType = () => form.elements.addrType.value;

  function showAddressGroup() {
    const type = addrType();
    groups.forEach((g) => {
      const on = g.dataset.addrGroup === type;
      g.hidden = !on;
      // hidden fields are neither required nor validated
      g.querySelectorAll('input, textarea').forEach((el) => (el.disabled = !on));
    });
  }
  form.addEventListener('change', (e) => {
    if (e.target.matches('[data-addr-type]')) showAddressGroup();
  });
  form.addEventListener('reset', () => setTimeout(showAddressGroup));
  showAddressGroup();

  const addressFields = () =>
    addrType() === 'national'
      ? ['naBuilding', 'naStreet', 'naSecondary', 'naDistrict', 'naCity', 'naPostal', 'naShort']
      : ['address'];

  function validateField(input) {
    const check = validators[input.name];
    if (!check) return true;
    const ok = check(input.value);
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', String(!ok));
    if (err) err.textContent = ok ? '' : input.dataset.error;
    return ok;
  }

  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') validateField(e.target);
  });
  form.addEventListener('focusout', (e) => {
    if (e.target.value) validateField(e.target);
  });

  /* ── WhatsApp message ─────────────────────────────── */
  const sar = (n) => formatPrice(n, 'ar');

  function buildMessage(data) {
    const lines = cart.lines();
    const items = lines
      .map(
        ({ item, size, addons, price, qty, lineTotal }, i) =>
          `${i + 1}. ${lineName(item, size, 'ar', addons)}\n    الكمية: ${qty} × ${sar(price)} = ${sar(lineTotal)}` +
          (item.sidesInOrder && item.description ? `\n    يشمل: ${item.description.ar}` : '') +
          (addons.some((a) => a.price === null) ? '\n    (سعر الإضافة يُؤكَّد عبر واتساب)' : ''),
      )
      .join('\n');
    const fee = cart.deliveryFee();
    const addonTbd = lines.some((l) => l.addons.some((a) => a.price === null));

    return [
      `*طلب جديد — ${siteConfig.name.ar}*`,
      // Reference of the recorded copy (first 8 characters of its request id), only when recording is on.
      ...(data.reference ? [`*رقم الطلب:* ${data.reference}`] : []),
      '',
      `*الاسم:* ${data.name}`,
      `*الجوال:* ${data.phone}`,
      ...data.address,
      '',
      '*تفاصيل الطلب:*',
      items,
      '',
      `*المجموع الفرعي:* ${sar(cart.subtotal())}`,
      `*التوصيل:* ${fee === null ? 'يُحدَّد عند التأكيد' : sar(fee)}`,
      `*الإجمالي:* ${sar(cart.total())}${addonTbd ? ' (دون سعر الإضافات)' : ''}`,
      '',
      `*ملاحظات:* ${data.notes || 'لا توجد'}`,
    ].join('\n');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['name', 'phone', ...addressFields()].map((n) => form.elements[n]);
    const invalid = fields.filter((f) => !validateField(f));
    if (invalid.length) {
      signal('checkout:invalid', { fields: invalid.map((f) => f.name) });
      invalid[0].focus();
      return;
    }
    if (cart.count() === 0) return goTo(1);

    const fd = new FormData(form);
    const val = (n) => (fd.get(n) ?? '').toString().trim();
    const address =
      addrType() === 'national'
        ? [
            '*عنوان التوصيل (العنوان الوطني):*',
            `رقم المبنى: ${digits(val('naBuilding'))}`,
            `الشارع: ${val('naStreet')}`,
            `الرقم الفرعي: ${digits(val('naSecondary'))}`,
            `الحي: ${val('naDistrict')}`,
            `المدينة: ${val('naCity')}`,
            `الرمز البريدي: ${digits(val('naPostal'))}`,
            ...(val('naUnit') ? [`رقم الشقة/الوحدة: ${toLatinDigits(val('naUnit'))}`] : []),
            ...(val('naShort') ? [`العنوان المختصر: ${normalizeShort(val('naShort'))}`] : []),
          ]
        : [`*عنوان التوصيل:* ${val('address')}`];

    // A new id per submission: the receiver stores one order per id.
    const requestId = ordersApiUrl ? newRequestId() : null;
    const reference = requestId ? `${requestId.slice(0, 4)}-${requestId.slice(4, 8)}`.toUpperCase() : null;

    const message = buildMessage({
      reference,
      name: val('name'),
      phone: normalizePhone(val('phone')),
      address,
      notes: val('notes'),
    });
    const url = whatsappUrl(message);
    if (!siteConfig.whatsappNumber) console.warn('[checkout] siteConfig.whatsappNumber is not set — WhatsApp will ask the customer to choose a chat.');

    if (requestId) {
      const national = addrType() === 'national';
      recordOrder({
        clientRequestId: requestId,
        name: val('name'),
        phone: normalizePhone(val('phone')),
        addressType: national ? 'national' : 'text',
        address: national ? null : val('address'),
        national: national
          ? {
              buildingNumber: digits(val('naBuilding')),
              street: val('naStreet'),
              secondaryNumber: digits(val('naSecondary')),
              district: val('naDistrict'),
              city: val('naCity'),
              postalCode: digits(val('naPostal')),
              unit: val('naUnit') ? toLatinDigits(val('naUnit')) : null,
              shortAddress: val('naShort') ? normalizeShort(val('naShort')) : null,
            }
          : null,
        notes: val('notes') || null,
        source: currentSource(),
        items: cart.lines().map((l) => ({ key: l.id, quantity: l.qty })),
      });
    }

    reopen.href = url;
    signal('checkout:whatsapp', { addressType: addrType() });
    // Must run synchronously inside the submit gesture to avoid popup blockers.
    const win = window.open(url, '_blank');
    signal('checkout:redirect', { method: win ? 'new_tab' : 'same_tab' });
    if (win) win.opener = null;
    else window.location.href = url;
    goTo(3);
  });

  modal.addEventListener('close', () => {
    if (current === 3) goTo(1);
  });
}

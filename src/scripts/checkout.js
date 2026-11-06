/**
 * Checkout — two-step modal (review → details) that hands the order to WhatsApp.
 *
 * Nothing is sent automatically: we open WhatsApp Click-to-Chat with a
 * pre-written Arabic message and the customer presses "Send" themselves.
 */
import { cart } from './cartStore.js';
import { renderLines, bindLineActions, openDialog, lineName } from './cart.js';
import { siteConfig, whatsappUrl } from '../data/siteConfig.js';
import { formatPrice } from '../i18n/ui.js';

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

  const validators = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => normalizePhone(v) !== null,
    address: (v) => v.trim().length >= 8,
  };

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
    const items = cart
      .lines()
      .map(
        ({ item, size, price, qty, lineTotal }, i) =>
          `${i + 1}. ${lineName(item, size, 'ar')}\n    الكمية: ${qty} × ${sar(price)} = ${sar(lineTotal)}`,
      )
      .join('\n');
    const fee = cart.deliveryFee();

    return [
      `*طلب جديد — ${siteConfig.name.ar}*`,
      '',
      `*الاسم:* ${data.name}`,
      `*الجوال:* ${data.phone}`,
      `*عنوان التوصيل:* ${data.address}`,
      '',
      '*تفاصيل الطلب:*',
      items,
      '',
      `*المجموع الفرعي:* ${sar(cart.subtotal())}`,
      `*التوصيل:* ${fee === null ? 'يُحدَّد عند التأكيد' : sar(fee)}`,
      `*الإجمالي:* ${sar(cart.total())}`,
      '',
      `*ملاحظات:* ${data.notes || 'لا توجد'}`,
    ].join('\n');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['name', 'phone', 'address'].map((n) => form.elements[n]);
    const invalid = fields.filter((f) => !validateField(f));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    if (cart.count() === 0) return goTo(1);

    const fd = new FormData(form);
    const message = buildMessage({
      name: fd.get('name').toString().trim(),
      phone: normalizePhone(fd.get('phone').toString()),
      address: fd.get('address').toString().trim(),
      notes: fd.get('notes').toString().trim(),
    });
    const url = whatsappUrl(message);
    if (!siteConfig.whatsappNumber) console.warn('[checkout] siteConfig.whatsappNumber is not set — WhatsApp will ask the customer to choose a chat.');

    reopen.href = url;
    // Must run synchronously inside the submit gesture to avoid popup blockers.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url;
    goTo(3);
  });

  modal.addEventListener('close', () => {
    if (current === 3) goTo(1);
  });
}

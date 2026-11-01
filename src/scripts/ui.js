/**
 * Page chrome — sticky header state, mobile navigation, scroll reveals.
 */
const header = document.querySelector('[data-header]');
const toggle = document.querySelector('[data-nav-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const banner = header?.querySelector('.preview-banner');

/* ── Header ───────────────────────────────────────────── */
function setBannerHeight() {
  document.documentElement.style.setProperty('--banner-height', `${banner?.offsetHeight ?? 0}px`);
}
setBannerHeight();
window.addEventListener('resize', setBannerHeight, { passive: true });

function onScroll() {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ── Mobile navigation ────────────────────────────────── */
function setNav(open) {
  if (!toggle || !mobileNav) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
  mobileNav.hidden = !open;
  header.classList.toggle('is-open', open);
  document.body.classList.toggle('is-locked', open);
  document.body.classList.toggle('has-overlay', open);
}

toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
mobileNav?.addEventListener('click', (e) => {
  if (e.target.closest('a')) setNav(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setNav(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => e.matches && setNav(false));

/* ── Language switch keeps the current section ────────── */
document.querySelectorAll('[data-lang-switch]').forEach((a) => {
  a.addEventListener('click', () => {
    if (location.hash) a.href = a.getAttribute('href').split('#')[0] + location.hash;
  });
});

/* ── Reveal on scroll ─────────────────────────────────── */
const revealables = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-visible'));
}

/* Track the current section so in-page links read as "current" */
const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map([...navLinks].map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = byId.get(entry.target.id);
        if (link && entry.isIntersecting) {
          navLinks.forEach((a) => a.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  });
}

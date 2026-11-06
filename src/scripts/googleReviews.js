/**
 * Google reviews section — loads live data from /api/google-reviews
 * (server-side Places API proxy) and renders it. Review text is shown exactly
 * as Google returns it; nothing is stored in the browser.
 */
const section = document.querySelector('[data-reviews]');

if (section) {
  const lang = section.dataset.lang === 'en' ? 'en' : 'ar';
  const s = JSON.parse(section.dataset.strings || '{}');
  const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  const locale = lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB';

  const list = section.querySelector('[data-reviews-list]');
  const status = section.querySelector('[data-reviews-status]');
  const summary = section.querySelector('[data-reviews-summary]');
  const message = section.querySelector('[data-reviews-message]');
  const messageText = section.querySelector('[data-reviews-message-text]');
  const retry = section.querySelector('[data-reviews-retry]');
  const allLink = section.querySelector('[data-reviews-all]');
  const tpl = section.querySelector('#tpl-google-review');
  const skeleton = list.innerHTML;

  const setStars = (el, rating) => {
    const r = Math.max(0, Math.min(5, Number(rating) || 0));
    el.style.setProperty('--fill', `${(r / 5) * 100}%`);
    el.setAttribute('aria-label', fill(s.stars, { rating: r.toLocaleString(locale, { maximumFractionDigits: 1 }) }));
  };

  const setLink = (el, href) => {
    if (href) el.href = href;
    else el.removeAttribute('href');
  };

  function renderReview(r, i) {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.style.setProperty('--i', `${i * 90}ms`);

    node.querySelectorAll('[data-author-link]').forEach((a) => setLink(a, r.author.url));
    node.querySelector('[data-name]').textContent = r.author.name;
    node.querySelector('[data-initial]').textContent = r.author.name.trim().charAt(0);

    const img = node.querySelector('[data-photo]');
    if (r.author.photo) {
      img.src = r.author.photo;
      img.addEventListener('error', () => (img.hidden = true), { once: true });
    } else {
      img.hidden = true;
    }

    const time = node.querySelector('[data-date]');
    if (r.publishTime) {
      // Publication date as Google reports it, with Google's relative wording ("a month ago") alongside.
      const d = new Date(r.publishTime);
      const date = d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
      time.dateTime = r.publishTime;
      time.textContent = r.relativeTime ? `${date} · ${r.relativeTime}` : date;
    } else {
      time.textContent = r.relativeTime;
    }

    setStars(node.querySelector('[data-stars]'), r.rating);

    const text = node.querySelector('[data-text]');
    text.textContent = r.text;
    if (r.textLang) text.lang = r.textLang;
    if (!r.text) text.remove();

    const source = node.querySelector('[data-source]');
    setLink(source, r.reviewUrl || allLink.href);
    return node;
  }

  /* "Read more" only for reviews that are actually clamped */
  function wireToggles() {
    list.querySelectorAll('.gr').forEach((li) => {
      const text = li.querySelector('[data-text]');
      const btn = li.querySelector('[data-toggle]');
      if (!text || text.scrollHeight <= text.clientHeight + 2) return;
      btn.hidden = false;
      btn.textContent = s.more;
      btn.addEventListener('click', () => {
        const open = text.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? s.less : s.more;
      });
    });
  }

  function showMessage(text, canRetry) {
    list.hidden = true;
    message.hidden = false;
    messageText.textContent = text;
    retry.hidden = !canRetry;
    status.textContent = text;
  }

  async function load() {
    list.innerHTML = skeleton;
    list.hidden = false;
    list.setAttribute('aria-busy', 'true');
    message.hidden = true;

    let data;
    try {
      const res = await fetch(`/api/google-reviews?lang=${lang}`, { headers: { Accept: 'application/json' } });
      data = await res.json();
      if (!res.ok) throw new Error(data?.error || res.status);
    } catch (err) {
      list.setAttribute('aria-busy', 'false');
      // "not_configured" is a setup issue, not a transient one — no retry button.
      showMessage(s.error, err?.message !== 'not_configured');
      return;
    }

    const { place = {}, reviews = [] } = data;
    if (place.reviewsUrl) allLink.href = place.reviewsUrl;

    if (place.rating) {
      summary.hidden = false;
      summary.querySelector('[data-reviews-score]').textContent = Number(place.rating).toLocaleString(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      });
      setStars(summary.querySelector('[data-reviews-stars]'), place.rating);
      summary.querySelector('[data-reviews-count]').textContent = fill(s.basedOn, {
        count: Number(place.userRatingCount || 0).toLocaleString(locale),
      });
    }

    list.setAttribute('aria-busy', 'false');
    if (!reviews.length) {
      showMessage(s.empty, false);
      return;
    }

    list.replaceChildren(...reviews.map(renderReview));
    status.textContent = '';
    wireToggles();
  }

  retry.addEventListener('click', load);

  // Fetch only when the section is about to be seen — each request is a billable API call.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load();
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(section);
  } else {
    load();
  }
}

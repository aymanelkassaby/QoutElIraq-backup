/**
 * Central business configuration.
 *
 * Every value marked PLACEHOLDER must be replaced with real restaurant
 * information before launch. Leave a value as `null` / '' to hide it —
 * components never render an empty field.
 */

export const siteConfig = {
  // PLACEHOLDER — set to the production domain (used for canonical + Open Graph URLs).
  siteUrl: 'https://qootaliraq.com',

  name: { ar: 'قوت العراق', en: 'Qoot Al Iraq' },
  tagline: {
    ar: 'مطعم عراقي فاخر',
    en: 'Fine Iraqi Dining',
  },

  // WhatsApp ordering number — the ONLY place it is set. International format, digits only (no '+', no leading 0).
  // Every WhatsApp link on the site (order buttons, floating button, checkout message) goes through whatsappUrl() below.
  whatsappNumber: '966537337185',

  currency: { code: 'SAR', ar: 'ر.س', en: 'SAR' },

  // Delivery fee in SAR. PLACEHOLDER — `null` shows "confirmed on WhatsApp" instead of a number.
  deliveryFee: null,

  // Delivery area: a circle around the restaurant (owner, via Ayman, 2026-12-13). Delivery runs during the opening hours.
  // Shown in the location section and sent to search engines as the area served.
  deliveryRadiusKm: 15,

  // Shows a slim banner stating that menu, prices and photos are sample content.
  // Set to false once real business data is in place.
  previewMode: false,

  contact: {
    // Delivery numbers printed on the menu («أرقام التوصيل»). `display` as printed, `tel` in international form.
    // The first number also takes WhatsApp orders (whatsappNumber above, set by the owner).
    phones: [
      { display: '0537337185', tel: '+966537337185' },
      { display: '0537337186', tel: '+966537337186' },
    ],
    phone: '+966537337185', // first delivery number — used for structured data
    email: '', // PLACEHOLDER e.g. 'hello@yourdomain.sa'
  },

  // Opening hours as they appear on the site (footer + location section), one schedule per line: [days, times].
  hours: {
    ar: [['السبت – الأربعاء', '12:00 ظهراً – 1:00 فجراً'], ['الخميس والجمعة', '12:00 ظهراً – 2:00 فجراً']],
    en: [['Sat – Wed', '12:00 PM – 1:00 AM'], ['Thu & Fri', '12:00 PM – 2:00 AM']],
  },

  // The same hours in the form search engines read (schema.org). Keep in step with `hours` above and the Google listing.
  // A closing time after midnight belongs to the opening day.
  openingHours: [
    { days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'], opens: '12:00', closes: '01:00' },
    { days: ['Thursday', 'Friday'], opens: '12:00', closes: '02:00' },
  ],

  social: {
    // Official profiles, URLs exactly as supplied by the owner (2026-11-09). Empty = no icon shown.
    instagram: { handle: '@qoutaliraq', url: 'https://www.instagram.com/qoutaliraq?dlrf=MXhzdzlqbmh4NHp1Zw==' }, // new link from the owner (2026-11-12)
    facebook: 'https://www.facebook.com/people/Qout-Aleiraq/pfbid032rUUPpvmU3MiSN9Z1h4J5SUjpQGwtYDQZQFiXAraafDTabvJ8B37NDvw3eDqCGD6l/', // owner's page «Qout Aleiraq» (2026-12-14)
    tiktok: 'https://www.tiktok.com/@qootaliraq?_r=1&_t=ZS-9BFINzyDsJS',
    snapchat: 'https://snapchat.com/t/8obAADnT', // new link from the owner (2026-11-12)
    x: '',
  },

  /**
   * The restaurant's single location, as listed on its Google Maps entry (CID below).
   * Phone and opening hours come from `contact.phone` and `hours` above.
   */
  location: {
    city: { ar: 'الرياض 14518', en: 'Riyadh 14518' },
    address: { ar: 'طريق عرفات، الدار البيضاء', en: 'Arafat Rd, Ad Dar Al Baida' },
    mapsUrl: 'https://maps.google.com/?cid=17873095313229866353',
    // Structured data only (schema.org): the same address split into parts, and the pin of the Google listing.
    postal: { locality: { ar: 'الرياض', en: 'Riyadh' }, postalCode: '14518', country: 'SA' },
    geo: { latitude: 24.5709561, longitude: 46.7783075 },
    placeholder: false,
  },

  /**
   * Google Maps listing (verified: مطعم قوت العراق, Arafat Rd, Ad Dar Al Baida, Riyadh).
   * Used as the "Read all reviews" link when the live review data is unavailable.
   * Reviews themselves are loaded at runtime from the Places API — see src/server/google-reviews.js (parked).
   */
  googleMapsUrl: 'https://maps.google.com/?cid=17873095313229866353',

  /**
   * Photography. Slots take a photo from data/images.js (import { photos }) or a path under /public.
   * While a value is null an art-directed, clearly labelled placeholder is shown.
   */
  images: {
    hero: null, // e.g. '/images/hero.jpg'
    about: null,
    ogImage: '/images/og.jpg', // 1200×630, the feast-table photo + logo (2026-12-09); source: tools/og-image.html
  },

  /**
   * «لحظات من قوت العراق» film (Gallery section): edited from the restaurant's own footage,
   * 4:5, silent, 19 s loop, front-of-house only (no kitchen shots). Master + edit recipe: /media/moments-video/.
   * `sources` are picked by the rendered width (720 for phones, 1080 for larger / high-DPI screens).
   */
  /**
   * «إرث ما بين النهرين» film (About section arch): edited from the kitchen footage — grill smoke, bread craft,
   * the tannour, the grill master. 4:5, silent, 31 s loop. Master + edit recipe: /media/heritage-video/.
   */
  heritageVideo: {
    poster: '/videos/heritage-poster.webp',
    sources: [
      { src: '/videos/heritage-720.mp4', width: 720 },
      { src: '/videos/heritage-1080.mp4', width: 1080 },
    ],
    width: 1080,
    height: 1350,
  },

  // v3 (2026-11-09): the v2 film (owner's WhatsApp clips) with the cashier shot and the two tea shots replaced by
  // the owner's two new clips — window seating opens the film, the set table under the rope chandelier sits mid-way.
  // 4:5, silent, 15.4 s loop, one 720×900 file for all screens. Recipe: /media/moments-video/edit-recipe-v3.mjs.
  momentsVideo: {
    poster: '/videos/moments-v3-poster.webp',
    sources: [{ src: '/videos/moments-v3-720.mp4', width: 720 }],
    width: 1080,
    height: 1350,
  },
};

/** Builds a WhatsApp Click-to-Chat URL. Without a configured number the user picks the chat. */
export function whatsappUrl(text = '') {
  const base = siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}` : 'https://wa.me/';
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

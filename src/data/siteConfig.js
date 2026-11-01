/**
 * Central business configuration.
 *
 * Every value marked PLACEHOLDER must be replaced with real restaurant
 * information before launch. Leave a value as `null` / '' to hide it —
 * components never render an empty field.
 */
export const siteConfig = {
  // PLACEHOLDER — set to the production domain (used for canonical + Open Graph URLs).
  siteUrl: 'https://www.example.com',

  name: { ar: 'قوت العراق', en: 'Qout Al Iraq' },
  tagline: {
    ar: 'مطعم عراقي فاخر',
    en: 'Fine Iraqi Dining',
  },

  // WhatsApp number in international format, digits only, no "+" or leading zeros
  // e.g. '9665XXXXXXXX'. PLACEHOLDER — while empty, WhatsApp opens with the message
  // pre-filled and lets the customer choose the recipient (useful for testing).
  whatsappNumber: '',

  currency: { code: 'SAR', ar: 'ر.س', en: 'SAR' },

  // Delivery fee in SAR. PLACEHOLDER — `null` shows "confirmed on WhatsApp" instead of a number.
  deliveryFee: null,

  // Shows a slim banner stating that menu, prices and photos are sample content.
  // Set to false once real business data is in place.
  previewMode: true,

  contact: {
    phone: '', // PLACEHOLDER e.g. '+966 5X XXX XXXX'
    email: '', // PLACEHOLDER e.g. 'hello@yourdomain.sa'
  },

  // PLACEHOLDER — opening hours as they should appear on the site.
  hours: {
    ar: '[ساعات العمل — تُضاف لاحقاً]',
    en: '[Opening hours — to be added]',
  },

  social: {
    instagram: { handle: '', url: '' }, // PLACEHOLDER e.g. { handle: '@qout.aliraq', url: 'https://instagram.com/qout.aliraq' }
    tiktok: '',
    snapchat: '',
    x: '',
  },

  /**
   * Branches. `mapsUrl` is only rendered when a real address is supplied.
   * PLACEHOLDER entries below — replace with real branch data.
   */
  branches: [
    {
      id: 'branch-1',
      name: { ar: '[اسم الفرع الأول]', en: '[Branch name 1]' },
      city: { ar: '[المدينة]', en: '[City]' },
      address: { ar: '[العنوان التفصيلي]', en: '[Full street address]' },
      phone: '',
      hours: null,
      mapsUrl: '',
      placeholder: true,
    },
    {
      id: 'branch-2',
      name: { ar: '[اسم الفرع الثاني]', en: '[Branch name 2]' },
      city: { ar: '[المدينة]', en: '[City]' },
      address: { ar: '[العنوان التفصيلي]', en: '[Full street address]' },
      phone: '',
      hours: null,
      mapsUrl: '',
      placeholder: true,
    },
  ],

  /**
   * Customer reviews. Only add genuine reviews with the customer's permission.
   * PLACEHOLDER entries are rendered with a visible "placeholder" label.
   */
  reviews: [
    {
      quote: { ar: '[نص رأي العميل — يُستبدل بمراجعة حقيقية]', en: '[Customer review text — replace with a genuine review]' },
      author: { ar: '[اسم العميل]', en: '[Customer name]' },
      source: { ar: '[المصدر: Google / ...]', en: '[Source: Google / ...]' },
      rating: 5,
      placeholder: true,
    },
    {
      quote: { ar: '[نص رأي العميل — يُستبدل بمراجعة حقيقية]', en: '[Customer review text — replace with a genuine review]' },
      author: { ar: '[اسم العميل]', en: '[Customer name]' },
      source: { ar: '[المصدر: Google / ...]', en: '[Source: Google / ...]' },
      rating: 5,
      placeholder: true,
    },
    {
      quote: { ar: '[نص رأي العميل — يُستبدل بمراجعة حقيقية]', en: '[Customer review text — replace with a genuine review]' },
      author: { ar: '[اسم العميل]', en: '[Customer name]' },
      source: { ar: '[المصدر: Google / ...]', en: '[Source: Google / ...]' },
      rating: 5,
      placeholder: true,
    },
  ],

  /**
   * Photography. Drop files in /public/images and set the paths here.
   * While a value is null an art-directed, clearly labelled placeholder is shown.
   */
  images: {
    hero: null, // e.g. '/images/hero.jpg'
    about: null,
    chef: null,
    ogImage: null, // PLACEHOLDER — 1200×630 JPG/PNG for social sharing, e.g. '/images/og.jpg'
    gallery: [
      { src: null, alt: { ar: 'صالة الطعام', en: 'Dining room' } },
      { src: null, alt: { ar: 'مسكوف على الحطب', en: 'Masgouf over open fire' } },
      { src: null, alt: { ar: 'مائدة عراقية', en: 'Iraqi feast table' } },
      { src: null, alt: { ar: 'خبز التنور', en: 'Tannour bread' } },
      { src: null, alt: { ar: 'الشاي العراقي', en: 'Iraqi tea service' } },
      { src: null, alt: { ar: 'الحلويات العراقية', en: 'Iraqi sweets' } },
    ],
    instagram: [null, null, null, null, null, null],
  },
};

/** Builds a WhatsApp Click-to-Chat URL. Without a configured number the user picks the chat. */
export function whatsappUrl(text = '') {
  const base = siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}` : 'https://wa.me/';
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

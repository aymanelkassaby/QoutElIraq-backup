/**
 * Menu — single source of truth for the menu, featured sections, cart and checkout.
 *
 * SAMPLE DATA: dish names are traditional Iraqi dishes used as an example menu.
 * ALL PRICES ARE PLACEHOLDERS — replace with the restaurant's real menu and prices (SAR).
 *
 * Flags:
 *  signature  → shown first in "Our Recommendations" (the first one is the featured dish)
 *  bestSeller → also shown in "Our Recommendations"
 *  chefPick   → shown in "Chef Recommendations"
 *  image      → path under /public (e.g. '/images/menu/masgouf.jpg'); null shows a placeholder
 */

export const categories = [
  { id: 'starters', name: { ar: 'المقبلات', en: 'Starters' } },
  { id: 'grills', name: { ar: 'المشاوي', en: 'Grills' } },
  { id: 'mains', name: { ar: 'الأطباق الرئيسية', en: 'Main Courses' } },
  { id: 'desserts', name: { ar: 'الحلويات', en: 'Desserts' } },
  { id: 'drinks', name: { ar: 'المشروبات', en: 'Drinks' } },
];

export const menuItems = [
  // ── Starters ───────────────────────────────────────────
  {
    id: 'kubbat-halab',
    category: 'starters',
    name: { ar: 'كبة حلب', en: 'Kubbat Halab' },
    description: {
      ar: 'أقراص من الرز المطحون محشوة باللحم المفروم والزبيب واللوز، مقلية حتى القرمشة.',
      en: 'Golden rice shells filled with spiced minced meat, raisins and almonds.',
    },
    price: 38, // PLACEHOLDER
    image: null,
    bestSeller: true,
  },
  {
    id: 'dolma',
    category: 'starters',
    name: { ar: 'دولمة عراقية', en: 'Iraqi Dolma' },
    description: {
      ar: 'ورق عنب وبصل وباذنجان وفلفل محشو بالرز واللحم، مطهو على نار هادئة بدبس الرمان.',
      en: 'Vine leaves, onion, aubergine and peppers stuffed with rice and lamb, slow-cooked with pomegranate molasses.',
    },
    price: 55, // PLACEHOLDER
    image: null,
    signature: true,
    bestSeller: true,
  },
  {
    id: 'bagilla',
    category: 'starters',
    name: { ar: 'باقلاء بالدهن', en: 'Bagilla Bil Dihin' },
    description: {
      ar: 'فول مطبوخ على خبز التنور مع الدهن الحر والبيض، يُقدّم بالطريقة البغدادية.',
      en: 'Broad beans over tannour bread with ghee and egg, served the Baghdadi way.',
    },
    price: 32, // PLACEHOLDER
    image: null,
  },
  {
    id: 'iraqi-salad',
    category: 'starters',
    name: { ar: 'زلاطة عراقية', en: 'Iraqi Zalata' },
    description: {
      ar: 'طماطم وخيار وبصل وبقدونس بتتبيلة الليمون والسماق.',
      en: 'Tomato, cucumber, onion and parsley dressed with lemon and sumac.',
    },
    price: 22, // PLACEHOLDER
    image: null,
  },

  // ── Grills ─────────────────────────────────────────────
  {
    id: 'masgouf',
    category: 'grills',
    name: { ar: 'مسكوف', en: 'Masgouf' },
    description: {
      ar: 'سمك مفتوح ومشوي على نار الحطب على الطريقة البغدادية، يُقدّم مع العمبة وخبز التنور.',
      en: 'Butterflied fish slow-grilled over open wood fire, Baghdad style, with amba and tannour bread.',
    },
    price: 160, // PLACEHOLDER
    image: null,
    signature: true,
    chefPick: true,
  },
  {
    id: 'iraqi-kebab',
    category: 'grills',
    name: { ar: 'كباب عراقي', en: 'Iraqi Kebab' },
    description: {
      ar: 'لحم غنم مفروم مع البصل والبهارات، مشوي على الفحم ويُقدّم مع الطماطة المشوية.',
      en: 'Minced lamb with onion and spices, charcoal-grilled, with roasted tomato.',
    },
    price: 68, // PLACEHOLDER
    image: null,
    bestSeller: true,
  },
  {
    id: 'lamb-tikka',
    category: 'grills',
    name: { ar: 'تكة لحم', en: 'Lamb Tikka' },
    description: {
      ar: 'قطع لحم غنم متبّلة ومشوية على الفحم.',
      en: 'Marinated lamb cubes grilled over charcoal.',
    },
    price: 74, // PLACEHOLDER
    image: null,
  },
  {
    id: 'chicken-tikka',
    category: 'grills',
    name: { ar: 'تكة دجاج', en: 'Chicken Tikka' },
    description: {
      ar: 'صدور دجاج متبّلة باللبن والبهارات العراقية.',
      en: 'Chicken breast marinated in yoghurt and Iraqi spices.',
    },
    price: 58, // PLACEHOLDER
    image: null,
  },

  // ── Mains ──────────────────────────────────────────────
  {
    id: 'quzi',
    category: 'mains',
    name: { ar: 'قوزي على تمن', en: 'Quzi on Timman' },
    description: {
      ar: 'لحم غنم مطهو ببطء حتى يذوب، على رز عنبر بالمكسرات والزبيب.',
      en: 'Slow-roasted lamb that falls from the bone, over spiced rice with nuts and raisins.',
    },
    price: 145, // PLACEHOLDER
    image: null,
    signature: true,
    chefPick: true,
    bestSeller: true,
  },
  {
    id: 'tashreeb',
    category: 'mains',
    name: { ar: 'تشريب لحم', en: 'Lamb Tashreeb' },
    description: {
      ar: 'خبز عراقي منقوع بمرق اللحم والحمّص والنومي بصرة.',
      en: 'Iraqi bread soaked in rich lamb broth with chickpeas and dried Basra lime.',
    },
    price: 72, // PLACEHOLDER
    image: null,
    chefPick: true,
  },
  {
    id: 'tepsi',
    category: 'mains',
    name: { ar: 'تبسي باذنجان', en: 'Tepsi Baytinijan' },
    description: {
      ar: 'طبقات من الباذنجان والكفتة والطماطة والبطاطا، مخبوزة في الفرن.',
      en: 'Layers of aubergine, kofta, tomato and potato, baked in the oven.',
    },
    price: 66, // PLACEHOLDER
    image: null,
  },
  {
    id: 'iraqi-biryani',
    category: 'mains',
    name: { ar: 'برياني عراقي', en: 'Iraqi Biryani' },
    description: {
      ar: 'رز بالبهارات العراقية مع الدجاج والشعرية والبازلاء والمكسرات.',
      en: 'Spiced rice with chicken, vermicelli, peas and toasted nuts.',
    },
    price: 62, // PLACEHOLDER
    image: null,
  },
  {
    id: 'pacha',
    category: 'mains',
    name: { ar: 'باجة', en: 'Pacha' },
    description: {
      ar: 'الطبق البغدادي التقليدي، يُقدّم على خبز منقوع بالمرق.',
      en: 'The traditional Baghdadi dish, served over broth-soaked bread.',
    },
    price: 70, // PLACEHOLDER
    image: null,
  },

  // ── Desserts ───────────────────────────────────────────
  {
    id: 'kahi-geymar',
    category: 'desserts',
    name: { ar: 'كاهي وقيمر', en: 'Kahi & Geymar' },
    description: {
      ar: 'معجنات رقيقة مقرمشة بالقطر، تُقدّم مع القيمر العراقي.',
      en: 'Flaky syrup-glazed pastry with Iraqi clotted cream.',
    },
    price: 34, // PLACEHOLDER
    image: null,
    chefPick: true,
  },
  {
    id: 'kleicha',
    category: 'desserts',
    name: { ar: 'كليجة', en: 'Kleicha' },
    description: {
      ar: 'كعك عراقي بالتمر والهيل.',
      en: 'Iraqi date and cardamom pastries.',
    },
    price: 26, // PLACEHOLDER
    image: null,
  },
  {
    id: 'zalabia',
    category: 'desserts',
    name: { ar: 'زلابية', en: 'Zalabia' },
    description: {
      ar: 'حلوى مقلية مقرمشة بالقطر.',
      en: 'Crisp fried spirals soaked in syrup.',
    },
    price: 24, // PLACEHOLDER
    image: null,
  },

  // ── Drinks ─────────────────────────────────────────────
  {
    id: 'iraqi-chai',
    category: 'drinks',
    name: { ar: 'شاي عراقي بالهيل', en: 'Iraqi Cardamom Chai' },
    description: {
      ar: 'شاي مُهيّل يُقدّم في الإستكان.',
      en: 'Cardamom-scented black tea served in an istikan glass.',
    },
    price: 9, // PLACEHOLDER
    image: null,
  },
  {
    id: 'noomi-basra',
    category: 'drinks',
    name: { ar: 'نومي بصرة', en: 'Noomi Basra' },
    description: {
      ar: 'منقوع الليمون الأسود المجفف، ساخن أو بارد.',
      en: 'Dried black lime infusion, served hot or iced.',
    },
    price: 14, // PLACEHOLDER
    image: null,
  },
  {
    id: 'zbeeb',
    category: 'drinks',
    name: { ar: 'شربت زبيب', en: 'Zbeeb Sherbet' },
    description: {
      ar: 'شراب الزبيب البارد التقليدي.',
      en: 'Traditional chilled raisin sherbet.',
    },
    price: 16, // PLACEHOLDER
    image: null,
  },
  {
    id: 'shanina',
    category: 'drinks',
    name: { ar: 'شنينة', en: 'Shanina' },
    description: {
      ar: 'لبن عراقي بارد ومنعش.',
      en: 'Chilled, lightly salted Iraqi yoghurt drink.',
    },
    price: 12, // PLACEHOLDER
    image: null,
  },
];

export const menuById = Object.fromEntries(menuItems.map((item) => [item.id, item]));

/** "Our Recommendations": signature dishes first, then the remaining best sellers. */
export const recommendations = [
  ...menuItems.filter((i) => i.signature),
  ...menuItems.filter((i) => i.bestSeller && !i.signature),
];
export const chefPicks = menuItems.filter((i) => i.chefPick);

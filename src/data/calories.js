/**
 * Calories — copied from the restaurant's handwritten sheet «CamScanner 2026-7-25 15.19.pdf» (3 pages, owner, 2026-11-13).
 * The sheet is the only source: items it doesn't list have no calories here (and none are shown on the site).
 *
 * basis:
 *   'per100g' → the sheet says «السعرات لكل ١٠٠ ج». The mezze, salads and juices only say «Cal»; the owner
 *               confirmed (2026-11-13) that those are per 100 g too.
 *   'item'    → total for the dish as sold (dolma «نفر — كل السعرات», the platters «السعر — السعرات»).
 *   'size'    → total for one size only (masgouf: 750 for the whole fish at 95; no value for the half fish).
 * withoutTahini: kofta — the sheet lists «كفتة لحم بالطحينة» 313 and «كفتة لحم» 266; the site shows both (owner).
 *
 * Owner decisions (2026-11-13): «مشكل مشاوي» is written 1850 → read as 185 (trailing dot);
 * the 4 kg platter is written 9250, the same as the 5 kg one → left out until confirmed.
 */
const per100g = (kcal) => ({ kcal, basis: 'per100g' });
const total = (kcal) => ({ kcal, basis: 'item' });

export const calories = {
  // ── المشاوي (page 1) ──
  'kebab-qoot': per100g(341),
  'kebab-urfali': per100g(85),
  'kebab-iraqi': per100g(170),
  'kebab-halabi': per100g(145),
  'eggplant-kebab': per100g(238),
  'lamb-chops': per100g(148),
  'awsal-lamb': per100g(185),
  maalaq: per100g(140),
  'chicken-kebab': per100g(274),
  'shish-tawook': per100g(121),
  arayes: per100g(157),

  // ── دجاج على الفحم (page 1) ──
  'charcoal-chicken': per100g(227),
  'chicken-timman': per100g(260), // whole and half both 260

  // ── المشكّل (page 1) ──
  'mixed-grill': per100g(185),
  'mixed-lamb': per100g(80),
  'mixed-kebab': per100g(153),
  'mixed-awsal': per100g(219),
  'mixed-chicken': per100g(204),

  // ── صواني قوت العراق (page 3) ── 4 kg left out (see above)
  'tray-5kg': total(9250),
  'tray-3kg': total(5550),
  'tray-2kg': total(3700),

  // ── الأطباق العراقية (pages 1 & 2) ──
  masgouf: { kcal: 750, basis: 'size', size: 'fishWhole' },
  dolma: total(340),
  'hamees-qoot': per100g(265),
  'hamees-chicken-oven': per100g(243),
  'awsal-lamb-oven': per100g(265),
  'awsal-chicken-oven': per100g(134),
  tawaya: per100g(279),
  'kofta-tahini': { ...per100g(313), withoutTahini: 266 },

  // ── المقبّلات الباردة (page 2) ──
  hummus: per100g(178),
  'hummus-beetroot': per100g(189),
  mutabbal: per100g(156),
  'mutabbal-beetroot': per100g(178),
  'mix-plate': per100g(167),
  'baba-ghanouj': per100g(143),
  'vine-leaves': per100g(194),
  mezze: per100g(164),

  // ── المقبّلات الساخنة (page 2) ──
  'hummus-meat': per100g(283),
  'mutabbal-meat': per100g(213),

  // ── السلطات (pages 2 & 3) ──
  tabbouleh: per100g(117),
  fattoush: per100g(119),
  'green-salad': per100g(134),
  'olive-salad': per100g(155),
  'russian-salad': per100g(230),

  // ── المعجّنات (page 1) ──
  'lahm-ajeen-veg': per100g(208),
  'lahm-ajeen-pomegranate': per100g(208),

  // ── الساندويتشات (page 3) ──
  'sandwich-awsal': per100g(297),
  'sandwich-kebab': per100g(341),
  'sandwich-shish': per100g(242),
  'sandwich-chicken-kebab': per100g(272),

  // ── العصائر (page 3) ──
  'cocktail-qoot': per100g(153),
  'orange-press': per100g(116),
  'orange-blend': per100g(120),
  'orange-carrot': per100g(100),
  'banana-milk': per100g(350),
};

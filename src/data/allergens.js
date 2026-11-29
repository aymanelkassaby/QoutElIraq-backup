/**
 * Allergens — copied from the restaurant's sheet «مسببات الحساسية.docx» (owner, Nov 2026).
 * The sheet is the only source: items it doesn't list have no entry here (and show no allergen line).
 *
 * Each value is an array of allergen keys (labels in ui.js `allergen.*`), or [] for an item the sheet
 * explicitly marks «لا توجد مسببات حساسية رئيسية ظاهرة» (shown as a reassuring line).
 * Keys: sesame · milk · egg · gluten · fish.
 *
 * Notes from matching the sheet to the site (flagged to the owner, 2026-11-29):
 * - kofta-tahini: the sheet lists «كفتة لحم» as none, but our dish offers optional tahini (sesame) — kept as the sheet says.
 * - drinks are not in the sheet, so none of them show allergens here (incl. banana-milk, which does contain milk).
 */
export const allergens = {
  // المشاوي
  'kebab-qoot': [],
  'kebab-urfali': [],
  'kebab-iraqi': [],
  'kebab-halabi': [],
  'eggplant-kebab': [],
  'lamb-chops': [],
  'awsal-lamb': [],
  maalaq: [],
  'chicken-kebab': [],
  'shish-tawook': [],
  arayes: [],

  // دجاج على الفحم
  'charcoal-chicken': [],
  'chicken-timman': [],

  // المشكّل
  'mixed-grill': [],
  'mixed-lamb': [],
  'mixed-kebab': [],
  'mixed-awsal': [],
  'mixed-chicken': [],

  // الصواني — السمسم [حمص ومتبل]، الحليب [متبل وسلطة روسية ولبن خيار]، البيض [سلطة روسية]
  'tray-5kg': ['sesame', 'milk', 'egg'],
  'tray-4kg': ['sesame', 'milk', 'egg'],
  'tray-3kg': ['sesame', 'milk', 'egg'],
  'tray-2kg': ['sesame', 'milk', 'egg'],

  // الأطباق العراقية
  masgouf: ['fish', 'sesame'], // سمك قاروص + طحينة
  dolma: [],
  'hamees-qoot': [],
  'hamees-chicken-oven': [],
  'awsal-lamb-oven': [],
  'awsal-chicken-oven': [],
  tawaya: [],
  'kofta-tahini': [],

  // المقبّلات الباردة
  hummus: ['sesame'],
  'hummus-beetroot': ['sesame'],
  mutabbal: ['sesame', 'milk'],
  'mutabbal-beetroot': ['sesame', 'milk'],
  'mix-plate': ['sesame', 'milk'],
  'baba-ghanouj': [],
  'vine-leaves': [],
  mezze: ['sesame', 'milk', 'egg'],

  // السلطات
  tabbouleh: ['gluten'],
  fattoush: [],
  'green-salad': [],
  'olive-salad': [],
  'russian-salad': ['milk', 'egg'],

  // المقبّلات الساخنة
  'kubba-chicken-fried': ['gluten'],
  'kubba-lamb-fried': ['gluten'],
  'kubba-chicken-grilled': ['gluten'],
  'kubba-lamb-grilled': ['gluten'],
  fries: [],
  'mutabbal-meat': ['sesame', 'milk'],
  'hummus-meat': ['sesame'],

  // المعجّنات
  muhammara: ['gluten', 'sesame'],
  'muhammara-kashkaval': ['gluten', 'sesame', 'milk'],
  'lahm-ajeen-veg': ['gluten'],
  'lahm-ajeen-pomegranate': ['gluten'],

  // الساندويتشات — السمسم [حمص وطحينة]
  'sandwich-awsal': ['sesame'],
  'sandwich-kebab': ['sesame'],
  'sandwich-shish': ['sesame'],
  'sandwich-chicken-kebab': ['sesame'],
  'sandwich-maalaq': ['sesame'],
};

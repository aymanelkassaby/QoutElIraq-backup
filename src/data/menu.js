/**
 * Menu — single source of truth for the menu page, category cards, cart and checkout.
 *
 * Source: the restaurant's new printed menu, «المنيو لجديد .pdf» (14 pages, one section per page, 2026-11-11).
 * Arabic names, prices (SAR) and printed notes are copied exactly from it; the categories follow its page
 * titles (its separate «العصائر» and «المشروبات» pages are kept together as one category here).
 * English names are translations/transliterations for the /en/ page (not printed on the menu; to review).
 *
 * Item fields:
 *  price        → single price (SAR), or
 *  sizes        → [{ id, price }]; the size names come from i18n `size.<id>`:
 *                 s / m / l = صغير / وسط / كبير · p1 / p2 / fam = the grill portions by weight
 *                 (ربع كيلو / نصف كيلو / كيلو — set by the owner) · half / whole = نصف / حبة
 *  addons       → optional extras [{ id, price }] (name from i18n `addon.<id>`); price null = confirmed on WhatsApp.
 *                 A cart key with an extra becomes `<itemId>:<sizeId>+<addonId>`
 *  description  → only text printed on the menu (e.g. what comes with the dish); null when none
 *  image        → a photo from the printed menu (menu-photos.js), the restaurant shoot (dish-photos.js) or
 *                 data/images.js; then an AI-generated photo (ai-photos.js); without one, the official
 *                 logo on the stone surface (logo-fallback.js) until a real photo exists;
 *                 null for the categories in `textOnlyCategories` (juices & drinks)
 *
 * Category `id` doubles as the menu-page anchor (/menu/#grills). Category `image` is the
 * landing-page category card photo.
 */
import { photos } from './images.js';
import { menuPhotos as mp } from './menu-photos.js';
import { dishPhotos } from './dish-photos.js';
import { calories } from './calories.js';
import { allergens } from './allergens.js';
import { aiPhotos, aiDrinksLineup } from './ai-photos.js';
import { logoFallback } from './logo-fallback.js';

const sml = (s, m, l) => [{ id: 's', price: s }, { id: 'm', price: m }, { id: 'l', price: l }];
const sl = (s, l) => [{ id: 's', price: s }, { id: 'l', price: l }];
// Sandwiches: large only (owner, 2026-11-13 — the small size printed on the new menu is not offered), with an optional extra skewer whose price is
// confirmed on WhatsApp (`price: null` → shown as "price confirmed on WhatsApp", not added to the total).
const largeOnly = (l) => [{ id: 'l', price: l }];
const skewer = [{ id: 'skewer', price: null }];
const portions = (one, two, group) => [{ id: 'p1', price: one }, { id: 'p2', price: two }, { id: 'fam', price: group }];

export const categories = [
  { id: 'grills', name: { ar: 'المشاوي', en: 'Grills' }, image: mp['kebab-qoot'] },
  { id: 'charcoal-chicken', name: { ar: 'دجاج على الفحم', en: 'Charcoal Chicken' }, image: mp['charcoal-chicken'] },
  { id: 'mixed', name: { ar: 'المشكّل', en: 'Mixed Grills' }, image: mp['cat-mixed'] },
  { id: 'platters', name: { ar: 'صواني قوت العراق', en: 'Qoot Al Iraq Platters' }, image: mp['tray-5kg'] },
  { id: 'iraqi', name: { ar: 'الأطباق العراقية', en: 'Iraqi Dishes' }, image: mp['cat-iraqi'] },
  { id: 'cold-mezze', name: { ar: 'المقبّلات الباردة', en: 'Cold Mezze' }, image: mp['cat-cold-mezze'] },
  { id: 'salads', name: { ar: 'السلطات', en: 'Salads' }, image: mp['cat-salads'] },
  { id: 'hot-mezze', name: { ar: 'المقبّلات الساخنة', en: 'Hot Appetizers' }, image: photos.starters },
  { id: 'pastries', name: { ar: 'المعجّنات', en: 'Oven Pastries' }, image: mp['cat-pastries'] },
  { id: 'sandwiches', name: { ar: 'الساندويتشات', en: 'Sandwiches' }, image: mp['sandwich-shish'] },
  { id: 'drinks', name: { ar: 'العصائر والمشروبات', en: 'Juices & Drinks' }, image: aiDrinksLineup },
];

// Categories listed without product photos (no complete set of real photos yet): items get `image: null`
// and the menu page shows them as a text list. The image files themselves are kept in /public.
export const textOnlyCategories = new Set(['drinks']);

/** Categories cooked over charcoal: their dish photos say so in the alt text (photoAlt in i18n/ui.js). */
const charcoalGrilledCategories = new Set(['grills', 'mixed', 'platters']);
export const isCharcoalGrilled = (categoryId) => charcoalGrilledCategories.has(categoryId);

const item = (category, id, ar, en, rest) => ({
  id,
  category,
  name: { ar, en },
  description: null,
  image: textOnlyCategories.has(category) ? null : (dishPhotos[id] ?? aiPhotos[id] ?? logoFallback),
  calories: calories[id] ?? null, // only items on the restaurant's calorie sheet (calories.js)
  allergens: allergens[id] ?? null, // null = not on the allergen sheet; [] = sheet says none shown (allergens.js)
  ...rest,
});
const note = (ar, en) => ({ ar, en });

export const menuItems = [
  // ── المشاوي ─────────────────────────────────────────── (page 7)
  item('grills', 'kebab-qoot', 'كباب (قوت العراق)', 'Kebab (Qoot Al Iraq)', { sizes: portions(35, 70, 140), image: mp['kebab-qoot'] }),
  item('grills', 'kebab-urfali', 'كباب (أورفلي)', 'Kebab (Urfali)', { sizes: portions(37, 74, 148), image: mp['kebab-urfali'] }),
  item('grills', 'kebab-iraqi', 'كباب عراقي', 'Iraqi Kebab', { sizes: portions(36, 72, 144), image: mp['kebab-iraqi'] }),
  item('grills', 'kebab-halabi', 'كباب حلبي', 'Aleppo Kebab', { sizes: portions(36, 72, 144), image: mp['kebab-halabi'] }),
  item('grills', 'eggplant-kebab', 'كباب الباذنجان', 'Eggplant Kebab', { sizes: portions(36, 72, 144), image: mp['eggplant-kebab'] }),
  item('grills', 'lamb-chops', 'ريش لحم', 'Lamb Chops', { sizes: portions(37, 74, 148), image: mp['lamb-chops'] }),
  item('grills', 'awsal-lamb', 'أوصال لحم', 'Lamb Awsal (Cubes)', { sizes: portions(37, 74, 148), image: mp['awsal-lamb'] }),
  // Half-kilo / kilo only, new prices (owner price sheet, Nov 2026); the per-portion sizes were dropped.
  item('grills', 'maalaq', 'معلاق', 'Maalaq', { sizes: [{ id: 'p2', price: 80 }, { id: 'fam', price: 160 }], image: mp['maalaq'] }),
  item('grills', 'chicken-kebab', 'كباب دجاج', 'Chicken Kebab', { sizes: portions(32, 64, 128), image: mp['chicken-kebab'] }),
  item('grills', 'shish-tawook', 'شيش طاووق', 'Shish Tawook', { sizes: portions(33, 66, 132), image: mp['shish-tawook'] }),
  item('grills', 'arayes', 'عرائس لحم', 'Meat Arayes', { price: 30 }),

  // ── دجاج على الفحم ──────────────────────────────────── (page 8)
  // Printed as four lines (plain / with rice × half / whole); kept as two products with two sizes each.
  item('charcoal-chicken', 'charcoal-chicken', 'دجاج على الفحم سادة', 'Plain Charcoal Chicken', {
    sizes: [{ id: 'half', price: 17 }, { id: 'whole', price: 34 }],
    image: mp['charcoal-chicken'],
  }),
  // One product, two sizes like the masgouf (owner, 2026-11-10): whole chicken 46, half chicken 23.
  item('charcoal-chicken', 'chicken-timman', 'دجاج على الفحم مع تمن', 'Charcoal Chicken with Rice', {
    sizes: [{ id: 'chickenHalf', price: 23 }, { id: 'chickenWhole', price: 46 }], // half first (owner, 2026-11-13)
    image: dishPhotos['whole-chicken-timman'],
  }),

  // ── المشكّل ──────────────────────────────────────────── (page 9)
  item('mixed', 'mixed-grill', 'مشكل مشاوي', 'Mixed Grill', { sizes: portions(34, 68, 136), image: mp['mixed-grill'] }),
  item('mixed', 'mixed-lamb', 'مشكل لحم', 'Mixed Lamb', { sizes: portions(36, 72, 144), image: mp['mixed-lamb'] }),
  item('mixed', 'mixed-kebab', 'مشكل كباب', 'Mixed Kebab', { sizes: portions(34, 68, 136), image: mp['mixed-kebab'] }),
  item('mixed', 'mixed-awsal', 'مشكل أوصال', 'Mixed Awsal', { sizes: portions(34, 68, 136), image: mp['mixed-awsal'] }),
  item('mixed', 'mixed-chicken', 'مشكل دجاج', 'Mixed Chicken', { sizes: portions(33, 65, 130), image: mp['mixed-chicken'] }),

  // ── صواني قوت العراق ─────────────────────────────────── (page 11)
  item('platters', 'tray-5kg', 'صينية قوت العراق مشكل 5 كيلو', 'Qoot Al Iraq Mixed Platter — 5 kg', {
    price: 680,
    description: note('5 مقبلات + 5 لبن خيار + 10 سلطة خضراء — مجاناً', '5 mezze + 5 yoghurt with cucumber + 10 green salads — free'),
    image: mp['tray-5kg'],
  }),
  item('platters', 'tray-4kg', 'صينية قوت العراق مشكل 4 كيلو', 'Qoot Al Iraq Mixed Platter — 4 kg', {
    price: 544,
    description: note('4 مقبلات + 4 لبن خيار + 5 سلطة خضراء — مجاناً', '4 mezze + 4 yoghurt with cucumber + 5 green salads — free'),
    image: mp['tray-4kg'],
  }),
  item('platters', 'tray-3kg', 'صينية قوت العراق مشكل 3 كيلو', 'Qoot Al Iraq Mixed Platter — 3 kg', {
    price: 408,
    description: note('3 مقبلات + 3 لبن خيار + 3 سلطة خضراء — مجاناً', '3 mezze + 3 yoghurt with cucumber + 3 green salads — free'),
    image: mp['tray-3kg'],
  }),
  item('platters', 'tray-2kg', 'صينية قوت العراق مشكل 2 كيلو', 'Qoot Al Iraq Mixed Platter — 2 kg', {
    price: 272,
    description: note('2 مقبلات + 2 لبن خيار + 2 سلطة خضراء — مجاناً', '2 mezze + 2 yoghurt with cucumber + 2 green salads — free'),
    image: mp['tray-2kg'],
  }),

  // ── الأطباق العراقية ─────────────────────────────────── (page 10)
  // One product, two sizes (owner, 2026-11-10): whole fish 95, half fish 55 (both printed on the new menu).
  // Both sizes come with the same sides; `sidesInOrder` repeats them in the WhatsApp order message.
  item('iraqi', 'masgouf', 'سمج مسكوف', 'Masgouf Fish', {
    sizes: [{ id: 'fishWhole', price: 95 }, { id: 'fishHalf', price: 55 }],
    description: note('أرز + طحينة + سلطة خضراء + سلطة حارة', 'Rice + tahini + green salad + spicy salad'),
    sidesInOrder: true,
    image: photos.masgoufStone,
  }),
  item('iraqi', 'dolma', 'دولمة عراقية', 'Iraqi Dolma', { price: 45, image: mp['dolma'] }),
  item('iraqi', 'hamees-qoot', 'حميس (قوت العراق)', 'Hamees (Qoot Al Iraq)', { price: 35 }),
  item('iraqi', 'hamees-chicken-oven', 'حميس دجاج بالفرن', 'Oven Chicken Hamees', { price: 32 }),
  item('iraqi', 'awsal-lamb-oven', 'أوصال لحم بالفرن', 'Oven Lamb Awsal', { price: 36 }),
  item('iraqi', 'awsal-chicken-oven', 'أوصال دجاج بالفرن', 'Oven Chicken Awsal', { price: 32 }),
  item('iraqi', 'tawaya', 'طواية عراقية', 'Iraqi Tawaya', { price: 35 }),
  item('iraqi', 'kofta-tahini', 'كفتة لحم (طحينة)', 'Lamb Kofta (Tahini)', { price: 33, description: note('الطحينة اختياري', 'Tahini optional') }),

  // ── المقبّلات الباردة ─────────────────────────────────── (page 4)
  item('cold-mezze', 'hummus', 'حمص', 'Hummus', { sizes: sml(8, 16, 30) }),
  item('cold-mezze', 'hummus-beetroot', 'حمص شمندر', 'Beetroot Hummus', { sizes: sml(10, 20, 30) }),
  item('cold-mezze', 'mutabbal', 'متبل', 'Mutabbal', { sizes: sml(8, 16, 30) }),
  item('cold-mezze', 'mutabbal-beetroot', 'متبل شمندر', 'Beetroot Mutabbal', { sizes: sml(10, 20, 30) }),
  item('cold-mezze', 'mix-plate', 'صحن ميكس', 'Mix Plate', { sizes: sml(8, 16, 30) }),
  item('cold-mezze', 'baba-ghanouj', 'بابا غنوج', 'Baba Ghanouj', { sizes: sml(8, 16, 30) }),
  item('cold-mezze', 'vine-leaves', 'ورق عنب', 'Vine Leaves', { sizes: sml(13, 25, 36) }),
  item('cold-mezze', 'mezze', 'مقبلات', 'Mezze', { sizes: sml(10, 18, 30) }),

  // ── السلطات ──────────────────────────────────────────── (page 5)
  item('salads', 'tabbouleh', 'تبولة', 'Tabbouleh', { sizes: sml(8, 16, 30) }),
  item('salads', 'fattoush', 'سلطة فتوش', 'Fattoush Salad', { sizes: sml(12, 20, 30) }),
  item('salads', 'green-salad', 'سلطة خضراء', 'Green Salad', { sizes: sml(5, 10, 20) }),
  item('salads', 'olive-salad', 'سلطة زيتون', 'Olive Salad', { sizes: sml(8, 16, 30) }),
  item('salads', 'russian-salad', 'سلطة روسية', 'Russian Salad', { sizes: sml(8, 16, 30) }),

  // ── المقبّلات الساخنة ─────────────────────────────────── (page 3)
  // Kubba sold by the piece («حبة»); the page shows a kubba photo. Names exactly as printed.
  item('hot-mezze', 'kubba-chicken-fried', 'حبة دجاج مقلية', 'Fried Chicken Kubba (per piece)', { price: 4, image: mp['kubba-fried'] }),
  item('hot-mezze', 'kubba-lamb-fried', 'حبة لحم مقلية', 'Fried Lamb Kubba (per piece)', { price: 5, image: mp['kubba-fried'] }),
  item('hot-mezze', 'kubba-chicken-grilled', 'حبة دجاج مشوية على الفحم', 'Charcoal-Grilled Chicken Kubba (per piece)', { price: 12, image: dishPhotos['kubba-grilled'] }),
  item('hot-mezze', 'kubba-lamb-grilled', 'حبة لحم مشوية على الفحم', 'Charcoal-Grilled Lamb Kubba (per piece)', { price: 14, image: dishPhotos['kubba-grilled'] }),
  item('hot-mezze', 'fries', 'بطاطس', 'Fries', { sizes: sl(7, 12) }),
  item('hot-mezze', 'mutabbal-meat', 'متبل باللحم', 'Mutabbal with Meat', { price: 28 }),
  item('hot-mezze', 'hummus-meat', 'حمص باللحم', 'Hummus with Meat', { price: 28 }),

  // ── المعجّنات ─────────────────────────────────────────── (page 6)
  item('pastries', 'muhammara', 'محمرة', 'Muhammara', { sizes: sl(10, 25) }),
  item('pastries', 'muhammara-kashkaval', 'محمرة بقشقوان', 'Muhammara with Kashkaval', { sizes: sl(12, 30) }),
  item('pastries', 'lahm-ajeen-veg', 'لحم بعجين الخضار', 'Lahm bi Ajeen with Vegetables', { sizes: sl(12, 30) }),
  item('pastries', 'lahm-ajeen-pomegranate', 'لحم بعجين دبس الرمان', 'Lahm bi Ajeen with Pomegranate Molasses', { sizes: sl(12, 30) }),

  // ── الساندويتشات ──────────────────────────────────────── (page 12)
  item('sandwiches', 'sandwich-awsal', 'ساندويتش أوصال لحم', 'Lamb Awsal Sandwich', { sizes: largeOnly(17), addons: skewer, image: mp['sandwich-awsal'] }),
  item('sandwiches', 'sandwich-kebab', 'ساندويتش كباب لحم', 'Lamb Kebab Sandwich', { sizes: largeOnly(15), addons: skewer }),
  item('sandwiches', 'sandwich-shish', 'ساندويتش شيش طاووق', 'Shish Tawook Sandwich', { sizes: largeOnly(14), addons: skewer, image: mp['sandwich-shish'] }),
  item('sandwiches', 'sandwich-chicken-kebab', 'ساندويتش كباب دجاج', 'Chicken Kebab Sandwich', { sizes: largeOnly(14), addons: skewer }),
  item('sandwiches', 'sandwich-maalaq', 'ساندويتش معلاق', 'Maalaq Sandwich', { sizes: largeOnly(20), addons: skewer }),

  // ── العصائر والمشروبات ─────────────────────────────────── (pages 13 & 14)
  item('drinks', 'cocktail-qoot', 'كوكتيل قوت العراق', 'Qoot Al Iraq Cocktail', { sizes: sml(8, 20, 30) }),
  item('drinks', 'orange-press', 'برتقال كبس', 'Pressed Orange', { sizes: sml(10, 28, 33) }),
  item('drinks', 'orange-blend', 'برتقال خلاط', 'Blended Orange', { sizes: sml(8, 22, 32) }),
  item('drinks', 'orange-carrot', 'برتقال جزر', 'Orange & Carrot', { sizes: sml(12, 35, 45) }),
  item('drinks', 'banana-milk', 'موز بالحليب', 'Banana with Milk', { sizes: sml(7, 18, 25) }),
  item('drinks', 'lemon-mint', 'ليمون نعناع', 'Lemon & Mint', { sizes: sml(7, 18, 25) }),
  item('drinks', 'lemon', 'ليمون', 'Lemon', { sizes: sml(7, 18, 25) }),
  item('drinks', 'pomegranate', 'رمان', 'Pomegranate', { sizes: sml(7, 18, 25) }),
  item('drinks', 'mango', 'مانجا', 'Mango', { sizes: sml(7, 18, 25) }),
  item('drinks', 'apple', 'تفاح', 'Apple', { sizes: sml(7, 18, 25) }),
  item('drinks', 'strawberry', 'فراولة', 'Strawberry', { sizes: sml(7, 18, 25) }),
  item('drinks', 'avocado', 'افوكادو', 'Avocado', { sizes: sml(9, 25, 33) }),
  item('drinks', 'guava', 'جوافة', 'Guava', { sizes: sml(7, 18, 25) }),
  item('drinks', 'pineapple', 'اناناس', 'Pineapple', { sizes: sml(13, 37, 52) }),
  item('drinks', 'kids-juice', 'عصير قوت للاطفال', 'Qoot Kids’ Juice', { sizes: sml(9, 25, 33) }),
  item('drinks', 'soft-drink', 'مشروب غازي', 'Soft Drink', { sizes: [{ id: 's', price: 3.5 }, { id: 'm', price: 5 }] }),
  item('drinks', 'water-nova', 'مياه نوفا', 'Nova Water', { sizes: [{ id: 's', price: 1 }] }),
  item('drinks', 'kinza', 'كينزا', 'Kinza', { sizes: [{ id: 's', price: 2.5 }] }),
  item('drinks', 'laban-ayran', 'لبن عيران', 'Ayran (Laban)', { sizes: sl(3, 10) }),
];

export const menuById = Object.fromEntries(menuItems.map((i) => [i.id, i]));

/**
 * Orderable units. A cart key is the item id, or `<itemId>:<sizeId>` for sized items.
 * Prices are always read from here, never from storage.
 */
export const orderables = Object.fromEntries(
  menuItems.flatMap((i) => {
    const base = i.sizes
      ? i.sizes.map((s) => ({ key: `${i.id}:${s.id}`, item: i, size: s.id, price: s.price, addons: [] }))
      : [{ key: i.id, item: i, size: null, price: i.price, addons: [] }];
    // one extra variant per add-on; a null add-on price is confirmed on WhatsApp and not added here
    const withAddons = base.flatMap((b) =>
      (i.addons ?? []).map((a) => ({ ...b, key: `${b.key}+${a.id}`, price: b.price + (a.price ?? 0), addons: [a] })),
    );
    return [...base, ...withAddons].map((o) => [o.key, o]);
  }),
);

/** Lowest price of an item (for "from" labels). */
export const priceFrom = (i) => (i.sizes ? Math.min(...i.sizes.map((s) => s.price)) : i.price);

/** "Our Recommendations" (section not on the page): the printed menu marks no signature dishes. */
export const recommendations = menuItems.filter((i) => i.signature);

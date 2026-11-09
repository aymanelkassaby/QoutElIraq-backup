/**
 * Restaurant photography (supplied «باقي الصور» shoot) for dishes that had no photo,
 * treated like menu-photos.js: dish cut out of the studio/table shot and centred on the burgundy stone surface.
 * Masters: /media/dish-photos/<id>.png — keyed by menu item id.
 */
const photo = (id) => ({ path: `/images/menu/${id}`, width: 1200, height: 800, widths: [600, 800], formats: ['webp'] });

export const dishPhotos = Object.fromEntries(
  [
    'hummus',
    'mutabbal',
    'mutabbal-beetroot',
    'vine-leaves',
    'tabbouleh',
    'fattoush',
    'olive-salad',
    'awsal-lamb-oven',
    'kofta-tahini',
    'arayes',
    'lahm-ajeen-pomegranate',
    'mix-plate', // «حمص بابا غنوج» folder, assigned by the owner
    'mezze', // «مشكل» folder _MG_0972 (mixed cold-mezze plate), approved by the owner
    'russian-salad', // loose shoot _MG_0807, approved by the owner (replaces the earlier AI image)
    // Printed menu booklet «منيو قوت العراق_compressed.pdf» (28 pages, each a flat 1240×1754 scan):
    // dish cut out of the page by name, same treatment. Small in the source (~220 px), so softer than the shoot.
    'whole-chicken-timman', // p19 «حبة كاملة علي الفحم مع تمن»
    'half-chicken-timman', // p19 «نصف حبة علي الفحم مع تمن»
    'awsal-chicken-oven', // p22 «أوصال دجاج بالفرن»
    'tawaya', // p22 «طواية عراقية»
    'hamees-qoot', // p22 «حميس لحم بالفرن» — confirmed by the owner as the same dish
    'mutabbal-meat', // p22 «متبل باللحم»
    'hummus-meat', // p22 «حمص باللحم»
    'sandwich-kebab', // p21 «سندويتش كباب لحم»
    'sandwich-chicken-kebab', // p21 «سندويتش كباب دجاج»
    'muhammara', // p23 «نفر محمرة»
    'muhammara-kashkaval', // p23 «نفر محمرة بقشقوان»
    'lahm-ajeen-veg', // p23 «نفر لحم بعجين الخضار»
    'hummus-beetroot', // p24 «حمص شمندر»
    'baba-ghanouj', // p24 «بابا غنوج»
    'green-salad', // p25 «سلطة خضراء»
    'kubba-grilled', // owner's photo «كبة مشوية على الفحم» (2026-11-08), replaces the AI image
  ].map((id) => [id, photo(id)]),
);

// The dish is ONE chicken on rice, but the printed-menu photo shows two: the right one was removed and its place
// filled with rice cloned from the same photo (owner-approved 2026-11-09). Master: whole-chicken-timman-one-piece.png;
// the original two-chicken files are kept unchanged.
dishPhotos['whole-chicken-timman'] = photo('whole-chicken-timman-one');

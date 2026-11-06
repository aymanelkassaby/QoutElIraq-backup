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
    'hamees-chicken', // «حميس بالفرن» folder, assigned by the owner
    'mix-plate', // «حمص بابا غنوج» folder, assigned by the owner
    'mezze', // «مشكل» folder _MG_0972 (mixed cold-mezze plate), approved by the owner
    'russian-salad', // loose shoot _MG_0807, approved by the owner (replaces the earlier AI image)
  ].map((id) => [id, photo(id)]),
);

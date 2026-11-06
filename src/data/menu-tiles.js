/**
 * Brand tiles (gold arch, khatam star, dish name set in Amiri) for dishes the restaurant has no photo of yet.
 * Typeset designs, not photographs — replace each with a real photo when one exists (add it to menu.js).
 * Generated — do not edit by hand. Masters: /media/menu-tiles/<id>.png
 */
const tile = (id) => ({ path: `/images/menu-tiles/${id}`, width: 1200, height: 800, widths: [600, 800], formats: ['webp'] });

export const menuTiles = Object.fromEntries(
  [
    'whole-chicken-timman',
    'half-chicken-timman',
    'hamees-qoot',
    'hamees-chicken',
    'awsal-chicken-oven',
    'tawaya',
    'hummus-beetroot',
    'mix-plate',
    'baba-ghanouj',
    'mezze',
    'corn-salad',
    'green-salad',
    'russian-salad',
    'kubba-grilled',
    'fries',
    'mutabbal-meat',
    'hummus-meat',
    'muhammara',
    'muhammara-kashkaval',
    'lahm-ajeen-veg',
    'sandwich-kebab',
    'sandwich-chicken-kebab',
    'cocktail-qoot',
    'orange-press',
    'orange-blend',
    'orange-carrot',
    'banana-milk',
    'lemon-mint',
    'lemon',
    'pomegranate',
    'mango',
    'apple',
    'strawberry',
    'avocado',
    'guava',
    'pineapple',
    'kids-juice',
    'soft-drink',
    'water-nova',
    'kinza',
  ].map((id) => [id, tile(id)]),
);

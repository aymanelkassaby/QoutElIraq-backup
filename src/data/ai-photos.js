/**
 * AI-generated food photos (Canva) for menu items the restaurant has no real photo of yet.
 * Styled to match the real menu photography (top-down, burgundy stone, warm light).
 * They are illustrations, not photos of the actual plates: replace each with a real photo
 * when one exists (add it to dish-photos.js, which takes priority). Masters: /media/ai-generated/menu/<id>.png
 */
const photo = (id) => ({ path: `/images/menu-ai/${id}`, width: 1200, height: 800, widths: [600, 800], formats: ['webp'] });

export const aiPhotos = Object.fromEntries(
  [
    // replaced by real photos from the printed menu (dish-photos.js): hummus-beetroot, baba-ghanouj,
    // half/whole-chicken-timman, hummus-meat, mutabbal-meat, sandwich-kebab
    'fries',
    'kubba-grilled',
    'banana-milk',
    'lemon-mint',
    'lemon',
    'orange-blend',
    'orange-carrot',
    'orange-press',
    'pomegranate',
  ].map((id) => [id, photo(id)]),
);

/**
 * Homepage «العصائر والمشروبات» category card: a lineup composed from six of the AI juice images above
 * (lemon, orange-carrot, banana-milk, lemon-mint, orange-press, pomegranate) on the shared stone.
 * AI-made, not a photograph — replace with a real shot of the juices when one exists.
 */
export const aiDrinksLineup = photo('cat-drinks-lineup');

/**
 * AI-generated food photos (Canva) for menu items the restaurant has no real photo of yet.
 * Styled to match the real menu photography (top-down, burgundy stone, warm light).
 * They are illustrations, not photos of the actual plates: replace each with a real photo
 * when one exists (add it to dish-photos.js, which takes priority). Masters: /media/ai-generated/menu/<id>.png
 */
const photo = (id) => ({ path: `/images/menu-ai/${id}`, width: 1200, height: 800, widths: [600, 800], formats: ['webp'] });

export const aiPhotos = Object.fromEntries(
  [
    'hummus-beetroot',
    'baba-ghanouj',
    'fries',
    'half-chicken-timman',
    'whole-chicken-timman',
    'hummus-meat',
    'kubba-grilled',
    'mutabbal-meat',
    'sandwich-kebab',
    'banana-milk',
    'lemon-mint',
    'lemon',
    'orange-blend',
    'orange-carrot',
    'orange-press',
    'pomegranate',
  ].map((id) => [id, photo(id)]),
);

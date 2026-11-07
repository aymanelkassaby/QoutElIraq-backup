/**
 * Restaurant photography, served from /public/images at fixed widths (`<path>-600w.webp`, …),
 * in the formats listed per photo (AVIF + WebP, or WebP only where it is the smaller file).
 * Only the restaurant's own photos belong here.
 *
 * Reference a photo from the data files (menu.js, siteConfig.js), never from components:
 *   image: photos.masgouf
 * `width` / `height` are the source proportions, used to reserve space before the image loads.
 */
const photo = (path, width, height, widths = [600, 800, 1920], formats = ['avif', 'webp']) => ({ path, width, height, widths, formats });

// Brand-treated dish photos (burgundy background): WebP is smaller than AVIF at every width, so WebP only.
// Processed masters live in /media/processed-preview/full; the camera originals are untouched.
const treated = (path) => photo(path, 2400, 1600, [600, 800, 1920], ['webp']);

export const photos = {
  // Menu items
  masgouf: photo('/images/menu/masgouf', 4180, 6264),
  // Same masgouf shot, fish and platter cut out and placed on the shared stone like the other menu photos
  masgoufStone: photo('/images/menu/masgouf-stone', 1200, 800, [600, 800], ['webp']),
  lambTikka: photo('/images/menu/lamb-tikka', 2576, 1717),
  chickenTikka: photo('/images/menu/chicken-tikka', 6264, 4180),
  iraqiKebab: photo('/images/menu/iraqi-kebab', 2576, 1717),

  // Category cards
  grills: treated('/images/categories/grills'), // IMG_7158 — mixed grill platter
  starters: treated('/images/categories/starters'), // IMG_7183 — kubba platter

  // Brand — the official logo badge (source kept in /media/brand/qoot-logo-512.png)
  logo: photo('/images/brand/logo', 512, 512, [96, 192]),

  // Tannour bread — frames from MVI_7339.MP4 (2.06 s square, 2.78 s wide); crops kept in /media/tannour
  tannour: photo('/images/about/tannour', 900, 900, [450, 900]),
  // Wide gallery tile; focus keeps the loaf and the flame in frame when the tile crops the sides
  tannourBread: { ...photo('/images/gallery/tannour-bread', 1920, 1080, [800, 1280, 1920]), focus: '30% 50%' },

  // Gallery
  feastTable: photo('/images/gallery/feast-table', 2576, 1717),
  eggplantKebab: treated('/images/gallery/eggplant-kebab'), // IMG_7110
  lambChops: treated('/images/gallery/lamb-chops'), // IMG_7166
};

/** `srcset` for one format, e.g. "/images/menu/masgouf-600w.avif 600w, …". */
export function photoSrcset(p, format) {
  return p.widths.map((w) => `${p.path}-${w}w.${format} ${w}w`).join(', ');
}

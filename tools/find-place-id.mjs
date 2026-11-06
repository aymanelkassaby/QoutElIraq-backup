/**
 * One-off helper: finds the Google Place ID for the restaurant so it can be set
 * as GOOGLE_PLACE_ID. Uses Text Search (New) — check that the printed name and
 * address match the real listing before copying the ID.
 *
 *   node --env-file=.env tools/find-place-id.mjs ["optional search text"]
 */
const apiKey = process.env.GOOGLE_MAPS_API_KEY;
if (!apiKey) {
  console.error('GOOGLE_MAPS_API_KEY is not set (add it to .env).');
  process.exit(1);
}

const textQuery = process.argv[2] ?? 'مطعم قوت العراق Arafat Rd Ad Dar Al Baida Riyadh';

const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': apiKey,
    'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.googleMapsUri',
  },
  body: JSON.stringify({ textQuery, languageCode: 'en', regionCode: 'SA' }),
});

if (!res.ok) {
  console.error(`Places API error ${res.status}:`, await res.text());
  process.exit(1);
}

const { places = [] } = await res.json();
if (!places.length) console.log('No match. Try a different search text.');
for (const p of places) {
  console.log(`\n${p.displayName?.text} — ${p.formattedAddress}`);
  console.log(`  rating ${p.rating} (${p.userRatingCount} reviews)`);
  console.log(`  ${p.googleMapsUri}`);
  console.log(`  GOOGLE_PLACE_ID=${p.id}`);
}

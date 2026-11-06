/**
 * GET /api/google-reviews?lang=ar|en
 *
 * Server-side proxy to the Google Places API (New) — Place Details.
 * The API key never leaves the server. Google's response is reduced to the
 * fields the reviews section needs and returned as-is: review text is never
 * edited, and nothing is stored or cached (Google Maps Platform terms).
 *
 * Note: Place Details returns at most 5 reviews, chosen by Google.
 */
import { getSecret } from 'astro:env/server';

export const prerender = false;

const FIELDS = ['id', 'displayName', 'formattedAddress', 'rating', 'userRatingCount', 'googleMapsUri', 'googleMapsLinks', 'reviews'];

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export async function GET({ url }) {
  const apiKey = getSecret('GOOGLE_MAPS_API_KEY');
  const placeId = getSecret('GOOGLE_PLACE_ID');
  if (!apiKey || !placeId) return json({ error: 'not_configured' }, 503);

  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'ar';
  const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}&regionCode=SA`;

  let place;
  try {
    const res = await fetch(endpoint, {
      headers: { 'X-Goog-Api-Key': apiKey, 'X-Goog-FieldMask': FIELDS.join(',') },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      // Log Google's message server-side only; the client gets a generic error.
      console.error('[google-reviews] Places API', res.status, await res.text());
      return json({ error: 'upstream' }, 502);
    }
    place = await res.json();
  } catch (err) {
    console.error('[google-reviews] request failed', err);
    return json({ error: 'upstream' }, 502);
  }

  const reviews = (place.reviews ?? [])
    .map((r) => {
      // Prefer the reviewer's original words over Google's machine translation.
      const text = r.originalText ?? r.text;
      return {
        rating: r.rating ?? null,
        text: text?.text ?? '',
        textLang: text?.languageCode ?? null,
        relativeTime: r.relativePublishTimeDescription ?? '',
        publishTime: r.publishTime ?? null,
        reviewUrl: r.googleMapsUri ?? null,
        author: {
          name: r.authorAttribution?.displayName ?? '',
          url: r.authorAttribution?.uri ?? null,
          photo: r.authorAttribution?.photoUri ?? null,
        },
      };
    })
    .filter((r) => r.author.name);

  return json({
    place: {
      name: place.displayName?.text ?? '',
      address: place.formattedAddress ?? '',
      rating: place.rating ?? null,
      userRatingCount: place.userRatingCount ?? 0,
      reviewsUrl: place.googleMapsLinks?.reviewsUri ?? place.googleMapsUri ?? null,
    },
    reviews,
  });
}

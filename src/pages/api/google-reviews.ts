// Live Google reviews for the business, via the Google Places API (New).
// Returns the rating, total review count, and the (up to 5) reviews Google exposes.
// The response is cached on Vercel's CDN, so Google is called a few times a day at most.
import type { APIRoute } from 'astro';
import { GOOGLE_PLACES_API_KEY, GOOGLE_PLACE_ID, GOOGLE_REVIEWS_MOCK } from 'astro:env/server';
import type { GoogleReviewsResponse } from '../../data/reviews';

export const prerender = false;

const CACHE_OK   = 'public, max-age=300, s-maxage=21600, stale-while-revalidate=86400'; // 6h fresh, serve stale up to 1 day while refreshing
const CACHE_FAIL = 'public, max-age=60, s-maxage=300';

const json = (body: unknown, status: number, cache: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  });

export const GET: APIRoute = async () => {
  if (import.meta.env.DEV && GOOGLE_REVIEWS_MOCK === '1') return json(MOCK, 200, 'no-store');

  if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) {
    // Not an error: the site just shows its own reviews until a key is set
    return json({ ok: false, error: 'not_configured' }, 200, CACHE_FAIL);
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(GOOGLE_PLACE_ID)}?languageCode=en`,
      {
        headers: {
          'X-Goog-Api-Key': GOOGLE_PLACES_API_KEY,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
        },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) {
      console.error('Places API error', res.status, await res.text());
      return json({ ok: false, error: 'upstream' }, 502, CACHE_FAIL);
    }
    const place = await res.json();

    const body: GoogleReviewsResponse = {
      ok: true,
      rating: place.rating ?? 0,
      count: place.userRatingCount ?? 0,
      mapsUrl: place.googleMapsUri,
      reviews: (place.reviews ?? [])
        .map((r: any) => ({
          name: r.authorAttribution?.displayName ?? 'Google user',
          authorUrl: r.authorAttribution?.uri,
          rating: r.rating ?? 5,
          when: r.relativePublishTimeDescription ?? '',
          text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
          publishTime: r.publishTime,
        }))
        .filter((r: { text: string }) => r.text.length > 0),
    };
    return json(body, 200, CACHE_OK);
  } catch (err) {
    console.error('Places API request failed', err);
    return json({ ok: false, error: 'fetch_failed' }, 502, CACHE_FAIL);
  }
};

const MOCK: GoogleReviewsResponse = {
  ok: true,
  rating: 4.9,
  count: 51,
  mapsUrl: 'https://maps.google.com/',
  reviews: [
    { name: 'Sample Person', authorUrl: 'https://maps.google.com/', rating: 5, when: '2 days ago', text: 'Sample Google review used for local testing. Clean fade & great convo <b>not bold</b>.' },
    { name: 'Ali', rating: 5, when: '1 week ago', text: 'Best barber in the 614! (this one should replace the hand-typed copy)' },
    { name: 'Another Sample', rating: 4, when: '3 weeks ago', text: 'Four-star sample to check the star display.' },
  ],
};

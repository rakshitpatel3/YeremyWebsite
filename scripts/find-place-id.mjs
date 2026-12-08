// Finds the Google Place ID for the shop.
// Usage:  GOOGLE_PLACES_API_KEY=your_key node scripts/find-place-id.mjs ["search text"]
const key = process.env.GOOGLE_PLACES_API_KEY;
if (!key) { console.error('Set GOOGLE_PLACES_API_KEY first.'); process.exit(1); }
const query = process.argv[2] ?? 'youvngprcuts Salon Lofts Sawmill 7501 Sawmill Rd Dublin OH';

const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Goog-Api-Key': key,
    'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.userRatingCount',
  },
  body: JSON.stringify({ textQuery: query }),
});
const data = await res.json();
if (!res.ok) { console.error(data); process.exit(1); }
for (const p of data.places ?? []) {
  console.log(`${p.id}  ${p.displayName?.text}  —  ${p.formattedAddress}  (${p.userRatingCount ?? 0} reviews)`);
}
if (!data.places?.length) console.log('No matches. Try different search text.');

// Opening hours — single source for the hero status, location, contact, about page and Google schema.
// Day index: 0 = Sunday … 6 = Saturday. [open, close] in 24h hours (shop time, America/New_York).
export const SHOP_HOURS: Record<number, [number, number] | null> = {
  0: [11, 16],
  1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [10, 20],
};

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const fmtHour = (h: number) => (h % 12 || 12) + (h < 12 ? 'am' : 'pm');
export const range = (d: number) => {
  const h = SHOP_HOURS[d];
  return h ? `${fmtHour(h[0])} – ${fmtHour(h[1])}` : 'Closed';
};
/** Short summary used in body text */
export const HOURS_SUMMARY = 'Mon–Sat 10am–8pm · Sun 11am–4pm';

// ─────────────────────────────────────────────────────────────
// Single source of truth for reviews.
//
// `ourReviews` are the hand-picked reviews baked into the page at
// build time. Live Google reviews (from /api/google-reviews) are
// merged on top of these in the browser. If Google can't be
// reached, the page simply shows these.
// ─────────────────────────────────────────────────────────────

export const GOOGLE = {
  /** Link that opens the "write a review" box on Google */
  reviewUrl: 'https://g.page/r/CTtTL2q0wl9bEAI/review',
  /** Google Business Profile */
  profileUrl: 'https://g.page/r/CTtTL2q0wl9bEAI',
  /**
   * Fallback numbers shown before live data loads (and if it fails).
   * Update these now and then so the first paint is accurate.
   */
  rating: 5.0,
  count: 46,
};

export type Review = {
  name: string;
  when: string;
  quote: string;
  /** Shorter version for the homepage card, if the full quote is long */
  short?: string;
  /** Phrase inside the quote to emphasize on the homepage */
  highlight?: string;
};

export const ourReviews: Review[] = [
  { name: 'Charles Bondurant', when: '3 days ago',   quote: "Yeremie does a great job on my son's haircut. He takes his time. He doesn't rush like some barbers do to get more money. I really appreciate him.", short: "Yeremie does a great job on my son's haircut. He takes his time — doesn't rush. I really appreciate him." },
  { name: 'Ali',               when: '1 week ago',   quote: 'Best barber in the 614!', highlight: 'Best barber in the 614!' },
  { name: 'Michael Kruglov',   when: '1 week ago',   quote: 'Yeremie is fantastic.', highlight: 'fantastic' },
  { name: 'Parker Campbell',   when: '2 weeks ago',  quote: 'He did a fantastic job and was great to talk to. Definitely returning!', short: 'Fantastic job and great to talk to. Definitely returning!', highlight: 'Definitely returning!' },
  { name: 'Ameer',             when: '2 weeks ago',  quote: 'Yeremie is cracked. Pure art.', highlight: 'Pure art.' },
  { name: 'Ali Mosalem',       when: '1 month ago',  quote: 'Chill, listens to what you want, and gets it right every time. Clean fades and I always leave looking right.', short: 'Chill, listens, gets it right every time. Clean fades, always leave looking right.', highlight: 'listens' },
  { name: 'Jose',              when: '3 weeks ago',  quote: 'Yeremie el mas duro!!! 100% Recommended 🔥🔥🇵🇷' },
  { name: 'Austin',            when: '3 weeks ago',  quote: 'Yeremie the best barber in Columbus.' },
  { name: 'Alexander',         when: '1 month ago',  quote: "He's attentive, skilled, and really listens to what you want. A great experience — highly recommend!" },
  { name: 'Russell',           when: '1 month ago',  quote: 'Best haircut in central Ohio.' },
  { name: 'Norber',            when: '2 months ago', quote: "This is my barber and I don't change him for no one!!! 🔥🔥🔥" },
  { name: 'Joe R',             when: '2 months ago', quote: 'Yeremie gives fire cuts. Very good experience, highly recommend.' },
  { name: 'Sara',              when: '2 months ago', quote: "He's the besttt barber in the cityyy." },
  { name: 'Grayson Benjamin',  when: '2 months ago', quote: 'Best in the business.' },
  { name: 'Joe Deptowicz',     when: '3 months ago', quote: 'Great cut and conversation. Highly recommend.' },
  { name: 'Andres',            when: '3 months ago', quote: 'Yeremie is dat dude fr fr — blessed me today.' },
  { name: 'Josiah',            when: '3 months ago', quote: 'Haircut came out exactly how I wanted. Taper was blended perfectly on both sides. 10/10.' },
  { name: 'Jonathan Escobar',  when: '4 months ago', quote: 'Papiii tumba a cualquier barber — my boy certified 🔥' },
];

/** The six shown on the homepage (in this order) */
export const homepageReviews = ourReviews.slice(0, 6);

/** Shape returned by /api/google-reviews */
export type GoogleReview = {
  name: string;
  authorUrl?: string;
  rating: number;
  when: string;
  text: string;
  publishTime?: string;
};
export type GoogleReviewsResponse = {
  ok: true;
  rating: number;
  count: number;
  mapsUrl?: string;
  reviews: GoogleReview[];
};

/** Normalise a name so "Ali M." and "ali m" match when de-duplicating */
export const nameKey = (n: string) => n.toLowerCase().replace(/[^a-z0-9]/g, '');

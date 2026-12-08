// Browser helpers: fetch live Google reviews once and build review cards.
// Everything uses textContent (never innerHTML) so review text can't inject markup.
import { nameKey, type GoogleReview, type GoogleReviewsResponse } from '../data/reviews';

let pending: Promise<GoogleReviewsResponse | null> | null = null;

export function loadGoogleReviews(): Promise<GoogleReviewsResponse | null> {
  pending ??= fetch('/api/google-reviews')
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d?.ok ? (d as GoogleReviewsResponse) : null))
    .catch(() => null);
  return pending;
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

/** "★★★★★" with any missing stars dimmed */
export function starsEl(cls: string, rating: number) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  const wrap = el('span', cls, '★'.repeat(n));
  wrap.setAttribute('aria-label', `${n} out of 5 stars`);
  if (n < 5) {
    const off = el('span', undefined, '★'.repeat(5 - n));
    off.style.opacity = '.25';
    wrap.append(off);
  }
  return wrap;
}

/** Reviewer name, linked to their Google profile when Google gives one */
export function nameEl(cls: string, r: GoogleReview) {
  if (!r.authorUrl) return el('span', cls, r.name);
  const a = el('a', cls, r.name);
  a.href = r.authorUrl; a.target = '_blank'; a.rel = 'noopener nofollow';
  return a;
}

export function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ') > max * 0.6 ? cut.lastIndexOf(' ') : max).trimEnd() + '…';
}

/** Fill any [data-google="rating"] / [data-google="count"] with live numbers */
export function applyTotals(d: GoogleReviewsResponse) {
  if (d.rating) document.querySelectorAll('[data-google="rating"]').forEach((e) => (e.textContent = d.rating.toFixed(1)));
  if (d.count)  document.querySelectorAll('[data-google="count"]').forEach((e) => (e.textContent = String(d.count)));
  document.querySelectorAll<HTMLAnchorElement>('[data-google="attribution"]').forEach((a) => {
    if (d.mapsUrl) a.href = d.mapsUrl;
    a.hidden = false;
  });
}

export const keyOf = (name: string) => nameKey(name);

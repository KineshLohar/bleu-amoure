/**
 * BLEU AMOURE — UTILITIES
 * Helper functions used across the entire app.
 */

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ── Class name merge ───────────────────────────────────────────────────────
// Combines clsx (conditional classes) + tailwind-merge (deduplication)
// Usage: cn('px-4 py-2', isActive && 'bg-gold-500', className)
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ── Price formatting ───────────────────────────────────────────────────────
export function formatPrice(amount: string | number, currency = 'INR'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num) || num <= 0) return '';
  return new Intl.NumberFormat('en-IN', {
    style:                 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

// ── Discount percentage ────────────────────────────────────────────────────
export function getDiscountPercent(price: string, compareAt: string | null): number {
  if (!compareAt) return 0;
  const p  = parseFloat(price);
  const cp = parseFloat(compareAt);
  if (cp <= 0 || cp <= p) return 0;
  return Math.round(((cp - p) / cp) * 100);
}

// ── Date formatting ────────────────────────────────────────────────────────
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

// ── Reading time ───────────────────────────────────────────────────────────
export function readingTime(html: string): string {
  const text  = html.replace(/<[^>]*>/g, '');
  const words = text.trim().split(/\s+/).length;
  return `${Math.ceil(words / 200)} min read`;
}

// ── Truncate ───────────────────────────────────────────────────────────────
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length).trimEnd() + '…';
}

// ── Pagination range (for URL-based pagination) ────────────────────────────
export function getPaginationRange(
  current: number,
  total:   number,
  siblings = 1,
): (number | '...')[] {
  const range: (number | '...')[] = [];
  const left  = Math.max(2, current - siblings);
  const right = Math.min(total - 1, current + siblings);

  range.push(1);
  if (left > 2)          range.push('...');
  for (let i = left; i <= right; i++) range.push(i);
  if (right < total - 1) range.push('...');
  if (total > 1)         range.push(total);

  return range;
}

// ── URL search param helpers ───────────────────────────────────────────────
export function updateParam(search: string, key: string, value: string | null): string {
  const params = new URLSearchParams(search);
  if (!value) {
    params.delete(key);
  } else {
    params.set(key, value);
    if (key !== 'page') params.delete('page'); // reset pagination on filter change
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

// ── Parse tags into map ────────────────────────────────────────────────────
// ['category:earrings', 'region:jodhpuri'] → { category: ['earrings'], region: ['jodhpuri'] }
export function parseTags(tags: string[]): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const tag of tags) {
    const [ns, val] = tag.split(':');
    if (ns && val) {
      result[ns] = result[ns] ? [...result[ns], val] : [val];
    }
  }
  return result;
}

// ── Animation stagger ──────────────────────────────────────────────────────
export function staggerDelay(i: number, base = 60): React.CSSProperties {
  return { animationDelay: `${i * base}ms` };
}

// ── Shopify image CDN resize ───────────────────────────────────────────────
export function shopifyImage(url: string, width: number): string {
  if (!url.includes('cdn.shopify.com')) return url;
  return `${url}&width=${width}`;
}

// ── Is new arrival (within N days) ────────────────────────────────────────
export function isNewArrival(createdAt: string, days = 30): boolean {
  return Date.now() - new Date(createdAt).getTime() < days * 86_400_000;
}

// ── Environment ───────────────────────────────────────────────────────────
export const isBrowser = typeof window !== 'undefined';

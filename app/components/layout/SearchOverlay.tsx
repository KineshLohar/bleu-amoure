/**
 * SEARCH OVERLAY — Bleu Amoure
 *
 * Full-screen takeover. Not a sidebar. Not a page.
 * Opens from the search icon in the header.
 * Live results as you type. Escape closes.
 * Products shown with image + price. Collections shown as text links.
 *
 * Philosophy: discovery, not retrieval.
 * The search exists to help someone find what they didn't know they wanted.
 *
 * When connecting Shopify:
 *   Replace localSearch() with fetcher.submit() to /search endpoint
 *   Use SearchFormPredictive + SearchResultsPredictive from Hydrogen scaffold
 */

import {useState, useEffect, useRef, useCallback} from 'react';
import {Link, useNavigate} from 'react-router';
import {Search, X, ArrowRight} from 'lucide-react';
import {cn, formatPrice} from '~/lib/utils';
import {ALL_PRODUCTS, CATEGORIES} from '~/data/mock-products';
import {COLLECTION_META} from '~/data/mock-collections';

// ── Local search (replace with Shopify predictive search when connected) ───────

interface SearchResults {
  products: typeof ALL_PRODUCTS;
  collections: Array<{handle: string; title: string; mood: string}>;
}

function localSearch(query: string): SearchResults {
  const q = query.toLowerCase().trim();

  if (!q) return {products: [], collections: []};

  const products = ALL_PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.productType.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  ).slice(0, 6);

  const collections = Object.values(COLLECTION_META)
    .filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.mood.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    )
    .slice(0, 3)
    .map((c) => ({handle: c.handle, title: c.title, mood: c.mood}));

  return {products, collections};
}

// ── Quick suggestion chips (shown before user types) ──────────────────────────

const SUGGESTIONS = [
  {label: 'Kundan',        href: '/collections/kundan'},
  {label: 'Bridal Sets',   href: '/collections/ethnic-bridal'},
  {label: 'Earrings',      href: '/collections/all?category=earrings'},
  {label: 'New Arrivals',  href: '/collections/all?special=new'},
  {label: 'Silver',        href: '/collections/silver'},
  {label: 'Best Sellers',      href: '/collections/all?special=bestseller'},
];

// ── Overlay component ─────────────────────────────────────────────────────────

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({open, onClose}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults>({products: [], collections: []});
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null!);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setResults({products: [], collections: []});
    }
  }, [open]);

  // Escape to close
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Debounced search
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setResults(localSearch(val));
    }, 180);
  };

  // Submit → go to collections with filter
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    navigate(`/collections/all?q=${encodeURIComponent(query.trim())}`);
  };

  const handleResultClick = () => {
    onClose();
  };

  const hasResults = results.products.length > 0 || results.collections.length > 0;
  const showEmpty = query.length > 1 && !hasResults;

  return (
    <>
      {/* ── Backdrop ──────────────────────────────────────────── */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-50 transition-all duration-400',
          open
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        style={{
          background: 'rgba(10,22,40,0.75)',
          backdropFilter: 'blur(8px)',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      {/* ── Panel ─────────────────────────────────────────────── */}
      <div
        role="dialog"
        aria-label="Search"
        aria-modal="true"
        className={cn(
          'fixed top-4 left-4 right-4 rounded-xl z-50 bg-ivory transition-all duration-500',
          open
            ? 'translate-y-0 opacity-100'
            : '-translate-y-4 opacity-0 pointer-events-none',
        )}
        style={{
          maxHeight: '100vh',
          transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
          boxShadow: '0 32px 80px rgba(10,22,40,0.25)',
        }}
      >
        {/* ── Search input row ─────────────────────────────────── */}
        <form onSubmit={handleSubmit}>
          <div className="container-bleu">
            <div className="flex items-center gap-4 py-5 border-b border-pearl">
              {/* Icon */}
              <Search size={20} strokeWidth={1.5} className="text-ink-muted flex-shrink-0" />

              {/* Input */}
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Search jewelry, collections, occasions…"
                autoComplete="off"
                spellCheck={false}
                className="flex-1 bg-transparent border-0 outline-none 
focus:outline-none focus:ring-0 focus:ring-offset-0 focus:shadow-none 
focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none 
appearance-none"
                style={{
                  fontSize: 'clamp(1rem, 2vw, 1.375rem)',
                  letterSpacing: '-0.01em',
                }}
              />

              {/* Clear */}
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setResults({products: [], collections: []});
                    inputRef.current?.focus();
                  }}
                  className="hidden w-8 h-8 lg:flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-muted hover:text-navy-900 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-navy-900/5 text-ink-muted hover:text-navy-900 transition-colors cursor-pointer"
              >
                <span
                  className="hidden sm:block font-sans"
                  style={{fontSize: '0.7rem', letterSpacing: '0.1em'}}
                >
                  Esc
                </span>
                <X size={16} className="sm:hidden" />
              </button>
            </div>
          </div>
        </form>

        {/* ── Results area ─────────────────────────────────────── */}
        <div
          className="container-bleu overflow-y-auto"
          style={{maxHeight: 'calc(92vh - 80px)'}}
        >
          {/* No query — show suggestions */}
          {!query && (
            <div className="py-10">
              <p
                className="font-sans text-ink-muted mb-5"
                style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
              >
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2.5">
                {SUGGESTIONS.map((s) => (
                  <Link
                    key={s.label}
                    to={s.href}
                    onClick={handleResultClick}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-pearl hover:border-navy-900/30 text-ink-soft hover:text-navy-900 font-sans transition-all duration-200 group"
                    style={{fontSize: '0.875rem'}}
                  >
                    {s.label}
                    <ArrowRight
                      size={13}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </Link>
                ))}
              </div>

              {/* Category quick links */}
              <div className="mt-10 pt-8 border-t border-pearl">
                <p
                  className="font-sans text-ink-muted mb-5"
                  style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
                >
                  Browse by Category
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/collections/all?category=${cat.id}`}
                      onClick={handleResultClick}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-ivory-dark hover:bg-pearl/60 text-navy-900 font-sans transition-colors group"
                      style={{fontSize: '0.875rem'}}
                    >
                      {cat.label}
                      <ArrowRight
                        size={13}
                        className="text-ink-muted/40 group-hover:text-gold-600 group-hover:translate-x-0.5 transition-all duration-200"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Has results */}
          {query && hasResults && (
            <div className="py-8 space-y-10">

              {/* Product results */}
              {results.products.length > 0 && (
                <div>
                  <p
                    className="font-sans text-ink-muted mb-5"
                    style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
                  >
                    Pieces
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {results.products.map((product) => (
                      <Link
                        key={product.id}
                        to={`/products/${product.handle}`}
                        onClick={handleResultClick}
                        className="group"
                      >
                        {/* Image */}
                        <div className="aspect-[3/4] rounded-xl overflow-hidden bg-ivory-dark mb-3">
                          <img
                            src={product.images.nodes[0]?.url}
                            alt={product.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        {/* Info */}
                        <p
                          className="font-sans text-navy-900 group-hover:text-gold-700 transition-colors line-clamp-2 leading-snug mb-1"
                          style={{fontSize: '0.8rem'}}
                        >
                          {product.title}
                        </p>
                        <p
                          className="font-sans text-ink-muted"
                          style={{fontSize: '0.75rem'}}
                        >
                          {formatPrice(
                            product.priceRange.minVariantPrice.amount,
                            product.priceRange.minVariantPrice.currencyCode,
                          )}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Collection results */}
              {results.collections.length > 0 && (
                <div className="border-t border-pearl pt-8">
                  <p
                    className="font-sans text-ink-muted mb-5"
                    style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
                  >
                    Collections
                  </p>
                  <div className="flex flex-col gap-1">
                    {results.collections.map((col) => (
                      <Link
                        key={col.handle}
                        to={`/collections/${col.handle}`}
                        onClick={handleResultClick}
                        className="group flex items-center justify-between px-4 py-3.5 rounded-xl hover:bg-ivory-dark transition-colors"
                      >
                        <div>
                          <span
                            className="font-sans font-medium text-navy-900 group-hover:text-gold-700 transition-colors"
                            style={{fontSize: '0.9375rem'}}
                          >
                            {col.title}
                          </span>
                          <span
                            className="ml-3 font-sans text-ink-muted"
                            style={{fontSize: '0.75rem'}}
                          >
                            {col.mood}
                          </span>
                        </div>
                        <ArrowRight
                          size={15}
                          className="text-ink-muted/30 group-hover:text-gold-500 group-hover:translate-x-1 transition-all duration-200"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Empty state */}
          {showEmpty && (
            <div className="py-16 text-center">
              <p
                className="font-serif text-navy-900 font-light mb-3"
                style={{fontSize: '1.75rem'}}
              >
                Nothing found for &ldquo;{query}&rdquo;
              </p>
              <p
                className="font-sans text-ink-muted mb-8"
                style={{fontSize: '0.875rem'}}
              >
                Try a different word, or browse by category below.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.slice(0, 4).map((s) => (
                  <Link
                    key={s.label}
                    to={s.href}
                    onClick={handleResultClick}
                    className="px-4 py-2 rounded-full border border-pearl hover:border-navy-900/30 font-sans text-ink-soft hover:text-navy-900 text-sm transition-all"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
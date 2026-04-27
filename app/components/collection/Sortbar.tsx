/**
 * SORT BAR — Bleu Amoure
 * Sort dropdown · Grid toggle · Active filter pills · Mobile filter trigger
 * Sits between hero and product grid
 */

import {SlidersHorizontal, LayoutGrid, Rows3, ChevronDown} from 'lucide-react';
import {useState, useRef, useEffect} from 'react';
import {cn} from '~/lib/utils';
import {
  SORT_OPTIONS,
  CATEGORIES,
  COLLECTIONS,
  PRICE_RANGES,
  type FilterState,
} from '~/data/mock-products';

interface SortBarProps {
  filters: FilterState;
  onSortChange: (sort: string) => void;
  onRemoveFilter: (key: keyof FilterState, value?: string) => void;
  totalResults: number;
  gridCols: 3 | 4;
  onGridToggle: () => void;
  onFilterOpen: () => void;
}

// ── Active filter pill ────────────────────────────────────────────────────────

function Pill({label, onRemove}: {label: string; onRemove: () => void}) {
  return (
    <div className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-navy-900 text-ivory rounded-full group">
      <span className="font-sans" style={{fontSize: '0.7rem', letterSpacing: '0.06em'}}>
        {label}
      </span>
      <button
        onClick={onRemove}
        className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0"
        aria-label={`Remove ${label} filter`}
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1 1L7 7M7 1L1 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// ── Sort dropdown ─────────────────────────────────────────────────────────────

function SortDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = SORT_OPTIONS.find((o) => o.id === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-navy-900/5 transition-colors group"
      >
        <span
          className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
          style={{fontSize: '0.75rem', letterSpacing: '0.06em'}}
        >
          {current.label}
        </span>
        <ChevronDown
          size={13}
          className={cn(
            'text-ink-muted transition-transform duration-200',
            open ? 'rotate-180' : 'rotate-0',
          )}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-pearl rounded-xl shadow-luxury z-50 py-1.5 overflow-hidden">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                onChange(opt.id);
                setOpen(false);
              }}
              className={cn(
                'w-full text-left px-4 py-2.5 font-sans transition-colors',
                opt.id === value
                  ? 'text-navy-900 bg-ivory-dark font-medium'
                  : 'text-ink-soft hover:text-navy-900 hover:bg-ivory',
              )}
              style={{fontSize: '0.8125rem'}}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Sort bar ──────────────────────────────────────────────────────────────────

export function SortBar({
  filters,
  onSortChange,
  onRemoveFilter,
  totalResults,
  gridCols,
  onGridToggle,
  onFilterOpen,
}: SortBarProps) {

  // Build active pills
  const pills: Array<{label: string; onRemove: () => void}> = [];

  if (filters.category) {
    const cat = CATEGORIES.find((c) => c.id === filters.category);
    if (cat) pills.push({label: cat.label, onRemove: () => onRemoveFilter('category')});
  }

  filters.collections.forEach((col) => {
    const c = COLLECTIONS.find((x) => x.id === col);
    if (c) pills.push({label: c.label, onRemove: () => onRemoveFilter('collections', col)});
  });

  if (filters.priceRange) {
    const pr = PRICE_RANGES.find((p) => p.id === filters.priceRange);
    if (pr) pills.push({label: pr.label, onRemove: () => onRemoveFilter('priceRange')});
  }

  if (filters.special) {
    const labels: Record<string, string> = {
      new: 'New Arrivals',
      bestseller: 'The Edit',
      sale: 'On Sale',
    };
    pills.push({label: labels[filters.special], onRemove: () => onRemoveFilter('special')});
  }

  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Top row */}
      <div className="flex items-center justify-between gap-3">
        {/* Left: mobile filter trigger + result count */}
        <div className="flex items-center gap-4">
          {/* Mobile filter button */}
          <button
            onClick={onFilterOpen}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-pearl hover:border-navy-900/30 rounded-xl transition-colors group"
          >
            <SlidersHorizontal size={14} className="text-ink-soft group-hover:text-navy-900 transition-colors" />
            <span
              className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
              style={{fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase'}}
            >
              Filter
            </span>
          </button>

          {/* Count */}
          <span
            className="hidden lg:block font-sans text-ink-muted"
            style={{fontSize: '0.8125rem'}}
          >
            {totalResults} {totalResults === 1 ? 'piece' : 'pieces'}
          </span>
        </div>

        {/* Right: sort + grid toggle */}
        <div className="flex items-center gap-2">
          <SortDropdown value={filters.sort} onChange={onSortChange} />

          {/* Divider */}
          <div className="hidden lg:block h-4 w-px bg-pearl" />

          {/* Grid toggle */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => gridCols !== 3 && onGridToggle()}
              aria-label="3-column grid"
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-lg transition-colors',
                gridCols === 3 ? 'bg-navy-900 text-ivory' : 'text-ink-muted hover:text-navy-900 hover:bg-navy-900/5',
              )}
            >
              <Rows3 size={15} />
            </button>
            <button
              onClick={() => gridCols !== 4 && onGridToggle()}
              aria-label="4-column grid"
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-lg transition-colors',
                gridCols === 4 ? 'bg-navy-900 text-ivory' : 'text-ink-muted hover:text-navy-900 hover:bg-navy-900/5',
              )}
            >
              <LayoutGrid size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Active filter pills */}
      {pills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {pills.map((pill) => (
            <Pill key={pill.label} label={pill.label} onRemove={pill.onRemove} />
          ))}
        </div>
      )}
    </div>
  );
}
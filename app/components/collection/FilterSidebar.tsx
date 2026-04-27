/**
 * FILTER SIDEBAR — Bleu Amoure
 * Pure controlled component — zero internal filter state.
 * Parent owns everything via searchParams.
 *
 * Key props:
 *   hideCollections      — omit collection picker on /collections/$handle
 *   availableCategories  — restrict to categories present in scope
 */

import {X, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {cn} from '~/lib/utils';
import {CATEGORIES, COLLECTIONS, PRICE_RANGES, type FilterState} from '~/data/mock-products';

export interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: Partial<FilterState>) => void;
  onClear: () => void;
  totalResults: number;
  hideCollections?: boolean;
  availableCategories?: string[];
  open: boolean;
  onClose: () => void;
}

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-navy-900/8 py-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group"
      >
        <span
          className="font-sans font-medium text-navy-900 group-hover:text-gold-700 transition-colors"
          style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
        >
          {title}
        </span>
        <ChevronDown
          size={14}
          className={cn('text-ink-muted transition-transform duration-300', open && 'rotate-180')}
        />
      </button>
      <div
        className={cn('overflow-hidden transition-all', open ? 'max-h-96 mt-4' : 'max-h-0')}
        style={{transitionDuration: '350ms', transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)'}}
      >
        {children}
      </div>
    </div>
  );
}

function Body({
  filters, onChange, onClear, onClose,
  totalResults, hideCollections, availableCategories,
  isMobile = false,
}: FilterSidebarProps & {isMobile?: boolean}) {
  const cats = availableCategories
    ? CATEGORIES.filter((c) => availableCategories.includes(c.id))
    : CATEGORIES;

  const hasActive =
    !!filters.category ||
    !!filters.priceRange ||
    !!filters.special ||
    (!hideCollections && filters.collections.length > 0);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-5 border-b border-navy-900/8">
        <div className="flex items-baseline gap-2">
          <span
            className="font-sans font-medium text-navy-900"
            style={{fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase'}}
          >
            Refine
          </span>
          <span className="font-sans text-ink-muted" style={{fontSize: '0.7rem'}}>
            {totalResults} {totalResults === 1 ? 'piece' : 'pieces'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {hasActive && (
            <button
              onClick={onClear}
              className="font-sans text-gold-700 hover:text-gold-600 transition-colors"
              style={{fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase'}}
            >
              Clear all
            </button>
          )}
          {isMobile && (
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-navy-900/5 text-ink-soft transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Category */}
        {cats.length > 1 && (
          <FilterSection title="Category">
            <div className="space-y-0.5">
              <button
                onClick={() => onChange({category: null})}
                className={cn(
                  'w-full flex items-center px-3 py-2.5 rounded-lg transition-all duration-200',
                  !filters.category ? 'bg-navy-900 text-ivory' : 'hover:bg-navy-900/4 text-ink-soft hover:text-navy-900',
                )}
              >
                <span className="font-sans" style={{fontSize: '0.8125rem'}}>All</span>
              </button>
              {cats.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onChange({category: filters.category === cat.id ? null : cat.id})}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200',
                    filters.category === cat.id ? 'bg-navy-900 text-ivory' : 'hover:bg-navy-900/4 text-ink-soft hover:text-navy-900',
                  )}
                >
                  <span className="font-sans" style={{fontSize: '0.8125rem'}}>{cat.label}</span>
                  {filters.category === cat.id && (
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Collection — hidden on handle page */}
        {!hideCollections && (
          <FilterSection title="Collection" defaultOpen={false}>
            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.map((col) => {
                const active = filters.collections.includes(col.id);
                return (
                  <button
                    key={col.id}
                    onClick={() => {
                      const next = active
                        ? filters.collections.filter((c) => c !== col.id)
                        : [...filters.collections, col.id];
                      onChange({collections: next});
                    }}
                    className={cn(
                      'px-3 py-1.5 rounded-full border font-sans transition-all duration-200',
                      active
                        ? 'bg-navy-900 border-navy-900 text-ivory'
                        : 'border-pearl text-ink-soft hover:border-navy-900/30 hover:text-navy-900',
                    )}
                    style={{fontSize: '0.75rem'}}
                  >
                    {col.label}
                  </button>
                );
              })}
            </div>
          </FilterSection>
        )}

        {/* Price */}
        <FilterSection title="Price">
          <div className="space-y-0.5">
            {PRICE_RANGES.map((range) => (
              <button
                key={range.id}
                onClick={() => onChange({priceRange: filters.priceRange === range.id ? null : range.id})}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                  filters.priceRange === range.id ? 'bg-navy-900 text-ivory' : 'hover:bg-navy-900/4 text-ink-soft hover:text-navy-900',
                )}
              >
                <div
                  className={cn(
                    'w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                    filters.priceRange === range.id ? 'border-gold-400' : 'border-ink-muted/40',
                  )}
                >
                  {filters.priceRange === range.id && <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                </div>
                <span className="font-sans text-left" style={{fontSize: '0.8125rem'}}>{range.label}</span>
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Special */}
        <FilterSection title="Shop" defaultOpen={false}>
          <div className="space-y-0.5">
            {([
              {id: 'new',        label: 'New Arrivals'},
              {id: 'bestseller', label: 'The Edit'},
              {id: 'sale',       label: 'On Sale'},
            ] as const).map((item) => (
              <button
                key={item.id}
                onClick={() => onChange({special: filters.special === item.id ? null : item.id})}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200',
                  filters.special === item.id ? 'bg-navy-900 text-ivory' : 'hover:bg-navy-900/4 text-ink-soft hover:text-navy-900',
                )}
              >
                <span className="font-sans" style={{fontSize: '0.8125rem'}}>{item.label}</span>
                {item.id === 'new' && (
                  <span
                    className={cn(
                      'font-sans rounded-full px-2 py-0.5 flex-shrink-0',
                      filters.special === 'new' ? 'bg-gold-500/20 text-gold-300' : 'bg-gold-500/10 text-gold-700',
                    )}
                    style={{fontSize: '0.6rem', letterSpacing: '0.1em'}}
                  >
                    NEW
                  </span>
                )}
              </button>
            ))}
          </div>
        </FilterSection>
      </div>
    </div>
  );
}

export function FilterSidebar(props: FilterSidebarProps) {
  return (
    <>
      {/* Desktop sticky */}
      <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide">
        <Body {...props} />
      </aside>

      {/* Mobile backdrop */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300',
          props.open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
        onClick={props.onClose}
      />

      {/* Mobile bottom sheet */}
      <div
        className={cn(
          'lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-ivory rounded-t-3xl px-6 pt-4 pb-6 max-h-[88vh] flex flex-col',
          props.open ? 'translate-y-0' : 'translate-y-full',
        )}
        style={{transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1)'}}
      >
        <div className="w-10 h-1 rounded-full bg-pearl mx-auto mb-5 flex-shrink-0" />
        <div className="flex-1 overflow-y-auto">
          <Body {...props} isMobile />
        </div>
        <button
          onClick={props.onClose}
          className="mt-5 flex-shrink-0 w-full py-4 bg-navy-900 hover:bg-navy-800 text-ivory rounded-xl font-sans font-semibold tracking-wider uppercase transition-colors"
          style={{fontSize: '0.75rem', letterSpacing: '0.15em'}}
        >
          View {props.totalResults} {props.totalResults === 1 ? 'Piece' : 'Pieces'}
        </button>
      </div>
    </>
  );
}
import {X, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router';

import {cn} from '~/lib/utils';

import type {
  CollectionListingFilters,
} from '~/lib/product/product.types';
import { buildCollectionUrl } from '~/lib/collection-utils';


const CATEGORIES = [
  {id: 'earrings', label: 'Earrings'},
  {id: 'necklace', label: 'Necklace'},
  {id: 'choker', label: 'Choker'},
  {id: 'pendant', label: 'Pendant'},
  {id: 'ring', label: 'Ring'},
  {id: 'bracelet', label: 'Bracelet'},
  {id: 'set', label: 'Jewellery Set'},
  {id: 'maang-tikka', label: 'Maang Tikka'},
  {id: 'matha-patti', label: 'Matha Patti'},
  {id: 'nose-ring', label: 'Nose Ring'},
  {id: 'anklet', label: 'Anklet'},
];

const TYPES = [
  {id: 'kundan', label: 'Kundan'},
  {id: 'polki', label: 'Polki'},
  {id: 'temple', label: 'Temple'},
  {id: 'navratna', label: 'Navratna'},
  {id: 'silver', label: 'Silver'},
  {id: 'modern', label: 'Modern'},
  {id: 'meenakari', label: 'Meenakari'},
  {id: 'pearl', label: 'Pearl'},
];

const REGIONS = [
  {id: 'rajasthani', label: 'Rajasthani'},
  {id: 'jodhpuri', label: 'Jodhpuri'},
  {id: 'jaipuri', label: 'Jaipuri'},
  {id: 'udaipuri', label: 'Udaipuri'},
  {id: 'kashmiri', label: 'Kashmiri'},
  {id: 'maharashtrian', label: 'Maharashtrian'},
  {id: 'mughal', label: 'Mughal'},
  {id: 'south-indian', label: 'South Indian'},
];

const THEMES = [
  {id: 'royal', label: 'Royal'},
  {id: 'heritage', label: 'Heritage'},
  {id: 'bridal', label: 'Bridal'},
  {id: 'modern', label: 'Modern'},
  {id: 'ethnic', label: 'Ethnic'},
  {id: 'festive', label: 'Festive'},
  {id: 'minimal', label: 'Minimal'},
  {id: 'statement', label: 'Statement'},
];

const MATERIALS = [
  {id: 'imitation', label: 'Imitation'},
  {id: 'silver', label: 'Silver'},
  {id: 'gold-plated', label: 'Gold Plated'},
  {id: 'oxidised', label: 'Oxidised'},
  {id: 'rose-gold', label: 'Rose Gold'},
  {id: 'rhodium', label: 'Rhodium'},
];

const SPECIALS = [
  {id: 'bestseller', label: 'Best Sellers'},
  {id: 'new-arrival', label: 'New Arrivals'},
  {id: 'sale', label: 'On Sale'},
  {id: 'exclusive', label: 'Exclusive'},
];

interface FilterSidebarProps {
  filters: CollectionListingFilters;
  pathname?: string;
  open?: boolean;
  onClose?: () => void;
}

function toggleValue(
  current: string[],
  value: string,
) {
  return current.includes(value)
    ? current.filter(
        (item) => item !== value,
      )
    : [...current, value];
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
  const [open, setOpen] =
    useState(defaultOpen);

  return (
    <div className="border-b border-navy-900/8 py-5">
      <button
        onClick={() =>
          setOpen((v) => !v)
        }
        className="w-full flex items-center justify-between group"
      >
        <span
          className="font-sans font-medium text-navy-900 group-hover:text-gold-700 transition-colors"
          style={{
            fontSize: '0.7rem',
            letterSpacing:
              '0.18em',
            textTransform:
              'uppercase',
          }}
        >
          {title}
        </span>

        <ChevronDown
          size={14}
          className={cn(
            'text-ink-muted transition-transform duration-300',
            open &&
              'rotate-180',
          )}
        />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-all',
          open
            ? 'max-h-[1000px] mt-4'
            : 'max-h-0',
        )}
      >
        {children}
      </div>
    </div>
  );
}

function MultiSelectGroup({
  items,
  selected,
  filterKey,
  filters,
  pathname,
}: {
  items: {
    id: string;
    label: string;
  }[];
  selected: string[];
  filterKey:
    | 'category'
    | 'type'
    | 'region'
    | 'theme'
    | 'material'
    | 'special';
  filters: CollectionListingFilters;
  pathname: string;
}) {
  return (
    <div className="space-y-0.5">
      {items.map((item) => {
        const active =
          selected.includes(
            item.id,
          );

        const href =
          buildCollectionUrl(
            pathname,
            filters,
            {
              [filterKey]:
                toggleValue(
                  selected,
                  item.id,
                ),
              after: null,
              before: null,
            },
          );

        return (
          <Link
            key={item.id}
            to={href}
            prefetch="intent"
            className={cn(
              'w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200',
              active
                ? 'bg-navy-900 text-ivory'
                : 'hover:bg-navy-900/4 text-ink-soft hover:text-navy-900',
            )}
          >
            <span
              className="font-sans"
              style={{
                fontSize:
                  '0.8125rem',
              }}
            >
              {item.label}
            </span>

            {active && (
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            )}
          </Link>
        );
      })}
    </div>
  );
}

function SidebarBody({
  filters,
  pathname,
  onClose,
}: {
  filters: CollectionListingFilters;
  pathname: string;
  onClose?: () => void;
}) {
  const clearUrl =
    buildCollectionUrl(
      pathname,
      {
        ...filters,
        type: [],
        category: [],
        region: [],
        theme: [],
        material: [],
        special: [],
        minPrice: null,
        maxPrice: null,
        available: null,
        after: null,
        before: null,
      },
    );

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between pb-5 border-b border-navy-900/8">
        <span
          className="font-sans font-medium text-navy-900"
          style={{
            fontSize:
              '0.7rem',
            letterSpacing:
              '0.18em',
            textTransform:
              'uppercase',
          }}
        >
          Refine
        </span>

        <div className="flex items-center gap-3">
          <Link
            to={clearUrl}
            prefetch="intent"
            className="font-sans text-gold-700 hover:text-gold-600 transition-colors"
            style={{
              fontSize:
                '0.7rem',
              letterSpacing:
                '0.1em',
              textTransform:
                'uppercase',
            }}
          >
            Clear all
          </Link>

          {onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-navy-900/5"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <FilterSection title="Category">
          <MultiSelectGroup
            items={CATEGORIES}
            selected={
              filters.category
            }
            filterKey="category"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Style">
          <MultiSelectGroup
            items={TYPES}
            selected={filters.type}
            filterKey="type"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Region">
          <MultiSelectGroup
            items={REGIONS}
            selected={
              filters.region
            }
            filterKey="region"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Theme">
          <MultiSelectGroup
            items={THEMES}
            selected={
              filters.theme
            }
            filterKey="theme"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Material">
          <MultiSelectGroup
            items={MATERIALS}
            selected={
              filters.material
            }
            filterKey="material"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection
          title="Shop"
          defaultOpen={false}
        >
          <MultiSelectGroup
            items={SPECIALS}
            selected={
              filters.special
            }
            filterKey="special"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>
      </div>
    </div>
  );
}

export function FilterSidebar({
  filters,
  pathname = '/collections/all',
  open = false,
  onClose,
}: FilterSidebarProps) {
  return (
    <>
      <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide">
        <SidebarBody
          filters={filters}
          pathname={pathname}
        />
      </aside>

      <div
        className={cn(
          'lg:hidden fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300',
          open
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          'lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-ivory rounded-t-3xl px-6 pt-4 pb-6 max-h-[88vh] flex flex-col',
          open
            ? 'translate-y-0'
            : 'translate-y-full',
        )}
        style={{
          transition:
            'transform 400ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div className="w-10 h-1 rounded-full bg-pearl mx-auto mb-5" />

        <div className="flex-1 overflow-y-auto">
          <SidebarBody
            filters={filters}
            pathname={pathname}
            onClose={onClose}
          />
        </div>
      </div>
    </>
  );
}
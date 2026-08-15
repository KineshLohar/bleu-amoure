/**
 * SORT BAR — Bleu Amoure
 * Production Shopify URL-driven version
 */

import {
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';

import {
  useState,
  useRef,
  useEffect,
} from 'react';

import {Link} from 'react-router';

import {cn} from '~/lib/utils';

import type {
  CollectionListingFilters,
  CollectionSortOption,
} from '~/lib/product/product.types';

import {buildCollectionUrl} from '~/lib/collection-utils';

const SORT_OPTIONS = [
  {
    id: 'featured',
    label: 'Featured',
  },
  {
    id: 'price-asc',
    label: 'Price: Low to High',
  },
  {
    id: 'price-desc',
    label: 'Price: High to Low',
  },
  {
    id: 'newest',
    label: 'Newest',
  },
  {
    id: 'name-asc',
    label: 'Name: A–Z',
  },
  {
    id: 'name-desc',
    label: 'Name: Z–A',
  },
] as const;

const CATEGORY_LABELS: Record<
  string,
  string
> = {
  earrings: 'Earrings',
  necklace: 'Necklace',
  choker: 'Choker',
  pendant: 'Pendant',
  ring: 'Ring',
  bracelet: 'Bracelet',
  set: 'Jewellery Set',
  'maang-tikka': 'Maang Tikka',
  'matha-patti': 'Matha Patti',
  'nose-ring': 'Nose Ring',
  anklet: 'Anklet',
};

const TYPE_LABELS: Record<
  string,
  string
> = {
  kundan: 'Kundan',
  polki: 'Polki',
  temple: 'Temple',
  navratna: 'Navratna',
  silver: 'Silver',
  modern: 'Modern',
  meenakari: 'Meenakari',
  pearl: 'Pearl',
};

const REGION_LABELS: Record<
  string,
  string
> = {
  rajasthani: 'Rajasthani',
  jodhpuri: 'Jodhpuri',
  jaipuri: 'Jaipuri',
  udaipuri: 'Udaipuri',
  kashmiri: 'Kashmiri',
  maharashtrian:
    'Maharashtrian',
  mughal: 'Mughal',
  'south-indian':
    'South Indian',
};

const THEME_LABELS: Record<
  string,
  string
> = {
  royal: 'Royal',
  heritage: 'Heritage',
  bridal: 'Bridal',
  modern: 'Modern',
  ethnic: 'Ethnic',
  festive: 'Festive',
  minimal: 'Minimal',
  statement: 'Statement',
};

const MATERIAL_LABELS: Record<
  string,
  string
> = {
  imitation: 'Imitation',
  silver: 'Silver',
  'gold-plated':
    'Gold Plated',
  oxidised: 'Oxidised',
  'rose-gold':
    'Rose Gold',
  rhodium: 'Rhodium',
};

const SPECIAL_LABELS: Record<
  string,
  string
> = {
  bestseller:
    'Best Sellers',
  // 'new-arrival':
  //   'New Arrivals',
  sale: 'On Sale',
  exclusive:
    'Exclusive',
};

interface SortBarProps {
  filters: CollectionListingFilters;
  totalResults?: number;
  pathname?: string;
  onFilterOpen?: () => void;
}

function Pill({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      to={href}
      prefetch="intent"
      preventScrollReset
      className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-navy-900 text-ivory rounded-full group"
    >
      <span
        className="font-sans"
        style={{
          fontSize:
            '0.7rem',
          letterSpacing:
            '0.06em',
        }}
      >
        {label}
      </span>

      <div className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0">
        <svg
          width="8"
          height="8"
          viewBox="0 0 8 8"
          fill="none"
        >
          <path
            d="M1 1L7 7M7 1L1 7"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </Link>
  );
}

function SortDropdown({
  value,
  pathname,
  filters,
}: {
  value: CollectionSortOption;
  pathname: string;
  filters: CollectionListingFilters;
}) {
  const [open, setOpen] =
    useState(false);

  const ref =
    useRef<HTMLDivElement>(
      null,
    );

  const current =
    SORT_OPTIONS.find(
      (o) => o.id === value,
    ) ?? SORT_OPTIONS[0];

  useEffect(() => {
    const handler = (
      e: MouseEvent,
    ) => {
      if (
        ref.current &&
        !ref.current.contains(
          e.target as Node,
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      'mousedown',
      handler,
    );

    return () =>
      document.removeEventListener(
        'mousedown',
        handler,
      );
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
    >
      <button
        onClick={() =>
          setOpen((v) => !v)
        }
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-navy-900/5 transition-colors group"
      >
        <span
          className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
          style={{
            fontSize:
              '0.75rem',
            letterSpacing:
              '0.06em',
          }}
        >
          {current.label}
        </span>

        <ChevronDown
          size={13}
          className={cn(
            'text-ink-muted transition-transform duration-200',
            open
              ? 'rotate-180'
              : 'rotate-0',
          )}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-pearl rounded-xl shadow-luxury z-50 py-1.5 overflow-hidden">
          {SORT_OPTIONS.map(
            (opt) => (
              <Link
                key={opt.id}
                to={buildCollectionUrl(
                  pathname,
                  filters,
                  {
                    sort: opt.id,
                    after: null,
                    before: null,
                  },
                )}
                prefetch="intent"
                preventScrollReset
                className={cn(
                  'block w-full text-left px-4 py-2.5 font-sans transition-colors',
                  opt.id ===
                    value
                    ? 'text-navy-900 bg-ivory-dark font-medium'
                    : 'text-ink-soft hover:text-navy-900 hover:bg-ivory',
                )}
                style={{
                  fontSize:
                    '0.8125rem',
                }}
              >
                {opt.label}
              </Link>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export function SortBar({
  filters,
  pathname = '/collections/all',
  onFilterOpen,
}: SortBarProps) {
  const pills: Array<{
    label: string;
    href: string;
  }> = [];

  filters.category.forEach(
    (value) => {
      pills.push({
        label:
          CATEGORY_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              category:
                filters.category.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  filters.type.forEach(
    (value) => {
      pills.push({
        label:
          TYPE_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              type:
                filters.type.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  filters.region.forEach(
    (value) => {
      pills.push({
        label:
          REGION_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              region:
                filters.region.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  filters.theme.forEach(
    (value) => {
      pills.push({
        label:
          THEME_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              theme:
                filters.theme.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  filters.material.forEach(
    (value) => {
      pills.push({
        label:
          MATERIAL_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              material:
                filters.material.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  filters.special.forEach(
    (value) => {
      pills.push({
        label:
          SPECIAL_LABELS[
            value
          ] ?? value,
        href:
          buildCollectionUrl(
            pathname,
            filters,
            {
              special:
                filters.special.filter(
                  (v) =>
                    v !== value,
                ),
              after: null,
              before: null,
            },
          ),
      });
    },
  );

  if (
    filters.available ===
    true
  ) {
    pills.push({
      label:
        'Available Now',
      href:
        buildCollectionUrl(
          pathname,
          filters,
          {
            available:
              null,
            after: null,
            before: null,
          },
        ),
    });
  }

  if (
    filters.minPrice !==
      null ||
    filters.maxPrice !==
      null
  ) {
    let label =
      'Price';

    if (
      filters.maxPrice ===
        10000 &&
      filters.minPrice ===
        null
    ) {
      label =
        'Under ₹10,000';
    } else if (
      filters.minPrice ===
        10000 &&
      filters.maxPrice ===
        25000
    ) {
      label =
        '₹10,000 – ₹25,000';
    } else if (
      filters.minPrice ===
        25000 &&
      filters.maxPrice ===
        50000
    ) {
      label =
        '₹25,000 – ₹50,000';
    } else if (
      filters.minPrice ===
        50000 &&
      filters.maxPrice ===
        null
    ) {
      label =
        'Above ₹50,000';
    }

    pills.push({
      label,
      href:
        buildCollectionUrl(
          pathname,
          filters,
          {
            minPrice:
              null,
            maxPrice:
              null,
            after: null,
            before: null,
          },
        ),
    });
  }

  return (
    <div className="flex flex-col gap-3 mb-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <button
            onClick={
              onFilterOpen
            }
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-pearl hover:border-navy-900/30 rounded-xl transition-colors group"
          >
            <SlidersHorizontal
              size={14}
              className="text-ink-soft group-hover:text-navy-900 transition-colors"
            />

            <span
              className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
              style={{
                fontSize:
                  '0.75rem',
                letterSpacing:
                  '0.08em',
                textTransform:
                  'uppercase',
              }}
            >
              Filter
            </span>
          </button>
        </div>

        <SortDropdown
          value={filters.sort}
          pathname={
            pathname
          }
          filters={filters}
        />
      </div>

      {pills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {pills.map(
            (pill) => (
              <Pill
                key={
                  pill.label
                }
                label={
                  pill.label
                }
                href={
                  pill.href
                }
              />
            ),
          )}
        </div>
      )}
    </div>
  );
}

// /**
//  * SORT BAR — Bleu Amoure
//  * Production Shopify URL-driven version
//  */

// import {
//   SlidersHorizontal,
//   LayoutGrid,
//   Rows3,
//   ChevronDown,
// } from 'lucide-react';

// import {
//   useState,
//   useRef,
//   useEffect,
// } from 'react';

// import {Link} from 'react-router';

// import {cn} from '~/lib/utils';

// import type {
//   CollectionListingFilters,
//   CollectionSortOption,
// } from '~/lib/product/product.types';
// import { buildCollectionUrl } from '~/lib/collection-utils';


// const SORT_OPTIONS = [
//   {
//     id: 'featured',
//     label: 'Featured',
//   },
//   {
//     id: 'price-asc',
//     label:
//       'Price: Low to High',
//   },
//   {
//     id: 'price-desc',
//     label:
//       'Price: High to Low',
//   },
//   {
//     id: 'newest',
//     label: 'Newest',
//   },
//   {
//     id: 'name-asc',
//     label: 'Name: A–Z',
//   },
//   {
//     id: 'name-desc',
//     label: 'Name: Z–A',
//   },
// ] as const;

// const CATEGORY_LABELS: Record<
//   string,
//   string
// > = {
//   earrings: 'Earrings',
//   necklace: 'Necklace',
//   choker: 'Choker',
//   pendant: 'Pendant',
//   ring: 'Ring',
//   bracelet: 'Bracelet',
//   set: 'Jewellery Set',
//   'maang-tikka':
//     'Maang Tikka',
//   'matha-patti':
//     'Matha Patti',
//   'nose-ring':
//     'Nose Ring',
//   anklet: 'Anklet',
// };

// const TYPE_LABELS: Record<
//   string,
//   string
// > = {
//   kundan: 'Kundan',
//   polki: 'Polki',
//   temple: 'Temple',
//   navratna: 'Navratna',
//   silver: 'Silver',
//   modern: 'Modern',
//   meenakari:
//     'Meenakari',
//   pearl: 'Pearl',
// };

// const REGION_LABELS: Record<
//   string,
//   string
// > = {
//   rajasthani:
//     'Rajasthani',
//   jodhpuri:
//     'Jodhpuri',
//   jaipuri: 'Jaipuri',
//   udaipuri:
//     'Udaipuri',
//   kashmiri:
//     'Kashmiri',
//   maharashtrian:
//     'Maharashtrian',
//   mughal: 'Mughal',
//   'south-indian':
//     'South Indian',
// };

// const THEME_LABELS: Record<
//   string,
//   string
// > = {
//   royal: 'Royal',
//   heritage:
//     'Heritage',
//   bridal: 'Bridal',
//   modern: 'Modern',
//   ethnic: 'Ethnic',
//   festive: 'Festive',
//   minimal: 'Minimal',
//   statement:
//     'Statement',
// };

// const MATERIAL_LABELS: Record<
//   string,
//   string
// > = {
//   imitation:
//     'Imitation',
//   silver: 'Silver',
//   'gold-plated':
//     'Gold Plated',
//   oxidised:
//     'Oxidised',
//   'rose-gold':
//     'Rose Gold',
//   rhodium: 'Rhodium',
// };

// const SPECIAL_LABELS: Record<
//   string,
//   string
// > = {
//   bestseller:
//     'Best Sellers',
//   'new-arrival':
//     'New Arrivals',
//   sale: 'On Sale',
//   exclusive:
//     'Exclusive',
// };

// interface SortBarProps {
//   filters: CollectionListingFilters;
//   totalResults?: number;
//   pathname?: string;
//   gridCols?: 3 | 4;
//   onGridToggle?: () => void;
//   onFilterOpen?: () => void;
// }

// function Pill({
//   label,
//   href,
// }: {
//   label: string;
//   href: string;
// }) {
//   return (
//     <Link
//       to={href}
//       prefetch="intent"
//       className="flex items-center gap-1.5 pl-3 pr-2 py-1.5 bg-navy-900 text-ivory rounded-full group"
//     >
//       <span
//         className="font-sans"
//         style={{
//           fontSize:
//             '0.7rem',
//           letterSpacing:
//             '0.06em',
//         }}
//       >
//         {label}
//       </span>

//       <div className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0">
//         <svg
//           width="8"
//           height="8"
//           viewBox="0 0 8 8"
//           fill="none"
//         >
//           <path
//             d="M1 1L7 7M7 1L1 7"
//             stroke="currentColor"
//             strokeWidth="1.2"
//             strokeLinecap="round"
//           />
//         </svg>
//       </div>
//     </Link>
//   );
// }

// function SortDropdown({
//   value,
//   pathname,
//   filters,
// }: {
//   value: CollectionSortOption;
//   pathname: string;
//   filters: CollectionListingFilters;
// }) {
//   const [open, setOpen] =
//     useState(false);

//   const ref =
//     useRef<HTMLDivElement>(
//       null,
//     );

//   const current =
//     SORT_OPTIONS.find(
//       (o) => o.id === value,
//     ) ?? SORT_OPTIONS[0];

//   useEffect(() => {
//     const handler = (
//       e: MouseEvent,
//     ) => {
//       if (
//         ref.current &&
//         !ref.current.contains(
//           e.target as Node,
//         )
//       ) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener(
//       'mousedown',
//       handler,
//     );

//     return () =>
//       document.removeEventListener(
//         'mousedown',
//         handler,
//       );
//   }, []);

//   return (
//     <div
//       ref={ref}
//       className="relative"
//     >
//       <button
//         onClick={() =>
//           setOpen((v) => !v)
//         }
//         className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-navy-900/5 transition-colors group"
//       >
//         <span
//           className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
//           style={{
//             fontSize:
//               '0.75rem',
//             letterSpacing:
//               '0.06em',
//           }}
//         >
//           {current.label}
//         </span>

//         <ChevronDown
//           size={13}
//           className={cn(
//             'text-ink-muted transition-transform duration-200',
//             open
//               ? 'rotate-180'
//               : 'rotate-0',
//           )}
//         />
//       </button>

//       {open && (
//         <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-pearl rounded-xl shadow-luxury z-50 py-1.5 overflow-hidden">
//           {SORT_OPTIONS.map(
//             (opt) => (
//               <Link
//                 key={opt.id}
//                 to={buildCollectionUrl(
//                   pathname,
//                   filters,
//                   {
//                     sort: opt.id,
//                     after:
//                       null,
//                     before:
//                       null,
//                   },
//                 )}
//                 prefetch="intent"
//                 className={cn(
//                   'block w-full text-left px-4 py-2.5 font-sans transition-colors',
//                   opt.id ===
//                     value
//                     ? 'text-navy-900 bg-ivory-dark font-medium'
//                     : 'text-ink-soft hover:text-navy-900 hover:bg-ivory',
//                 )}
//                 style={{
//                   fontSize:
//                     '0.8125rem',
//                 }}
//               >
//                 {opt.label}
//               </Link>
//             ),
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export function SortBar({
//   filters,
//   totalResults = 0,
//   pathname = '/collections/all',
//   gridCols = 4,
//   onGridToggle,
//   onFilterOpen,
// }: SortBarProps) {
//   const pills: Array<{
//     label: string;
//     href: string;
//   }> = [];

//   filters.category.forEach(
//     (value) => {
//       pills.push({
//         label:
//           CATEGORY_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               category:
//                 filters.category.filter(
//                   (v) =>
//                     v !==
//                     value,
//                 ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   filters.type.forEach(
//     (value) => {
//       pills.push({
//         label:
//           TYPE_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               type: filters.type.filter(
//                 (v) =>
//                   v !==
//                   value,
//               ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   filters.region.forEach(
//     (value) => {
//       pills.push({
//         label:
//           REGION_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               region:
//                 filters.region.filter(
//                   (v) =>
//                     v !==
//                     value,
//                 ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   filters.theme.forEach(
//     (value) => {
//       pills.push({
//         label:
//           THEME_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               theme:
//                 filters.theme.filter(
//                   (v) =>
//                     v !==
//                     value,
//                 ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   filters.material.forEach(
//     (value) => {
//       pills.push({
//         label:
//           MATERIAL_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               material:
//                 filters.material.filter(
//                   (v) =>
//                     v !==
//                     value,
//                 ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   filters.special.forEach(
//     (value) => {
//       pills.push({
//         label:
//           SPECIAL_LABELS[
//             value
//           ] ?? value,
//         href:
//           buildCollectionUrl(
//             pathname,
//             filters,
//             {
//               special:
//                 filters.special.filter(
//                   (v) =>
//                     v !==
//                     value,
//                 ),
//               after:
//                 null,
//               before:
//                 null,
//             },
//           ),
//       });
//     },
//   );

//   return (
//     <div className="flex flex-col gap-3 mb-4">
//       <div className="flex items-center justify-between gap-3">
//         <div className="flex items-center gap-4">
//           <button
//             onClick={
//               onFilterOpen
//             }
//             className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-pearl hover:border-navy-900/30 rounded-xl transition-colors group"
//           >
//             <SlidersHorizontal
//               size={14}
//               className="text-ink-soft group-hover:text-navy-900 transition-colors"
//             />

//             <span
//               className="font-sans text-ink-soft group-hover:text-navy-900 transition-colors"
//               style={{
//                 fontSize:
//                   '0.75rem',
//                 letterSpacing:
//                   '0.08em',
//                 textTransform:
//                   'uppercase',
//               }}
//             >
//               Filter
//             </span>
//           </button>

//           {/* <span
//             className="hidden lg:block font-sans text-ink-muted"
//             style={{
//               fontSize:
//                 '0.8125rem',
//             }}
//           >
//             {totalResults}{' '}
//             {totalResults === 1
//               ? 'piece'
//               : 'pieces'}
//           </span> */}
//         </div>

//         <div className="flex items-center gap-2">
//           <SortDropdown
//             value={filters.sort}
//             pathname={
//               pathname
//             }
//             filters={filters}
//           />

//           <div className="hidden lg:block h-4 w-px bg-pearl" />

//           {/* <div className="hidden lg:flex items-center gap-1">
//             <button
//               onClick={() =>
//                 gridCols !==
//                   3 &&
//                 onGridToggle?.()
//               }
//               className={cn(
//                 'w-8 h-8 flex items-center justify-center rounded-lg transition-colors',
//                 gridCols === 3
//                   ? 'bg-navy-900 text-ivory'
//                   : 'text-ink-muted hover:text-navy-900 hover:bg-navy-900/5',
//               )}
//             >
//               <Rows3
//                 size={15}
//               />
//             </button>

//             <button
//               onClick={() =>
//                 gridCols !==
//                   4 &&
//                 onGridToggle?.()
//               }
//               className={cn(
//                 'w-8 h-8 flex items-center justify-center rounded-lg transition-colors',
//                 gridCols === 4
//                   ? 'bg-navy-900 text-ivory'
//                   : 'text-ink-muted hover:text-navy-900 hover:bg-navy-900/5',
//               )}
//             >
//               <LayoutGrid
//                 size={14}
//               />
//             </button>
//           </div> */}
//         </div>
//       </div>

//       {pills.length > 0 && (
//         <div className="flex flex-wrap gap-2">
//           {pills.map(
//             (pill) => (
//               <Pill
//                 key={
//                   pill.label
//                 }
//                 label={
//                   pill.label
//                 }
//                 href={
//                   pill.href
//                 }
//               />
//             ),
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
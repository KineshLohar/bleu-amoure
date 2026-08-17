"use client";

import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type {
  CollectionListingFilters,
  CollectionSortOption,
} from "../collection.types";
import { buildCollectionUrl } from "../collection.action";
import { LocalizedLink } from "@/lib/LocalizedLink";

const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "newest", label: "Newest" },
  { id: "name-asc", label: "Name: A–Z" },
  { id: "name-desc", label: "Name: Z–A" },
] as const;

const LABELS: Record<string, string> = {
  earrings: "Earrings",
  necklace: "Necklace",
  choker: "Choker",
  pendant: "Pendant",
  ring: "Ring",
  bracelet: "Bracelet",
  set: "Jewellery Set",
  "maang-tikka": "Maang Tikka",
  "matha-patti": "Matha Patti",
  "nose-ring": "Nose Ring",
  anklet: "Anklet",

  kundan: "Kundan",
  polki: "Polki",
  temple: "Temple",
  navratna: "Navratna",
  silver: "Silver",
  modern: "Modern",
  meenakari: "Meenakari",
  pearl: "Pearl",

  rajasthani: "Rajasthani",
  jodhpuri: "Jodhpuri",
  jaipuri: "Jaipuri",
  udaipuri: "Udaipuri",
  kashmiri: "Kashmiri",
  maharashtrian: "Maharashtrian",
  mughal: "Mughal",
  "south-indian": "South Indian",

  royal: "Royal",
  heritage: "Heritage",
  bridal: "Bridal",
  ethnic: "Ethnic",
  festive: "Festive",
  minimal: "Minimal",
  statement: "Statement",

  imitation: "Imitation",
  "gold-plated": "Gold Plated",
  oxidised: "Oxidised",
  "rose-gold": "Rose Gold",
  rhodium: "Rhodium",

  bestseller: "Best Sellers",
  sale: "On Sale",
  exclusive: "Exclusive",
};

function Pill({ label, href }: { label: string; href: string }) {
  return (
    <LocalizedLink
      href={href}
      prefetch
      scroll={false}
      className="group flex items-center gap-1.5 rounded-full bg-navy-900 py-1.5 pl-3 pr-2 text-ivory"
    >
      <span
        className="font-sans"
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </span>

      <div className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full transition-colors group-hover:bg-white/20">
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path
            d="M1 1L7 7M7 1L1 7"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </LocalizedLink>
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
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current =
    SORT_OPTIONS.find((option) => option.id === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group flex items-center gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-navy-900/5"
      >
        <span
          className="font-sans text-ink-soft transition-colors group-hover:text-navy-900"
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.06em",
          }}
        >
          {current.label}
        </span>

        <ChevronDown
          size={13}
          className={cn(
            "text-ink-muted transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-52 overflow-hidden rounded-xl border border-pearl bg-white py-1.5 shadow-luxury">
          {SORT_OPTIONS.map((option) => (
            <LocalizedLink
              key={option.id}
              href={buildCollectionUrl(pathname, filters, {
                sort: option.id,
                after: null,
                before: null,
              })}
              prefetch
              scroll={false}
              onClick={() => setOpen(false)}
              className={cn(
                "block w-full px-4 py-2.5 text-left font-sans transition-colors",
                option.id === value
                  ? "bg-ivory-dark font-medium text-navy-900"
                  : "text-ink-soft hover:bg-ivory hover:text-navy-900",
              )}
              style={{ fontSize: "0.8125rem" }}
            >
              {option.label}
            </LocalizedLink>
          ))}
        </div>
      )}
    </div>
  );
}

export function SortBar({
  filters,
  pathname = "/collections/all",
  onFilterOpen,
}: {
  filters: CollectionListingFilters;
  totalResults?: number;
  pathname?: string;
  onFilterOpen?: () => void;
}) {
  const pills: Array<{
    label: string;
    href: string;
  }> = [];

  const addPills = (
    values: string[],
    key: "category" | "type" | "region" | "theme" | "material" | "special",
  ) => {
    values.forEach((value) => {
      pills.push({
        label: LABELS[value] ?? value,
        href: buildCollectionUrl(pathname, filters, {
          [key]: values.filter((item) => item !== value),
          after: null,
          before: null,
        }),
      });
    });
  };

  addPills(filters.category, "category");
  addPills(filters.type, "type");
  addPills(filters.region, "region");
  addPills(filters.theme, "theme");
  addPills(filters.material, "material");
  addPills(filters.special, "special");

  if (filters.available === true) {
    pills.push({
      label: "Available Now",
      href: buildCollectionUrl(pathname, filters, {
        available: null,
        after: null,
        before: null,
      }),
    });
  }

  if (filters.minPrice !== null || filters.maxPrice !== null) {
    let label = "Price";

    if (filters.minPrice === null && filters.maxPrice === 10000) {
      label = "Under ₹10,000";
    } else if (filters.minPrice === 10000 && filters.maxPrice === 25000) {
      label = "₹10,000 – ₹25,000";
    } else if (filters.minPrice === 25000 && filters.maxPrice === 50000) {
      label = "₹25,000 – ₹50,000";
    } else if (filters.minPrice === 50000 && filters.maxPrice === null) {
      label = "Above ₹50,000";
    }

    pills.push({
      label,
      href: buildCollectionUrl(pathname, filters, {
        minPrice: null,
        maxPrice: null,
        after: null,
        before: null,
      }),
    });
  }

  return (
    <div className="mb-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onFilterOpen}
          className="group flex items-center gap-2 rounded-xl border border-pearl px-4 py-2.5 transition-colors hover:border-navy-900/30 lg:hidden"
        >
          <SlidersHorizontal
            size={14}
            className="text-ink-soft transition-colors group-hover:text-navy-900"
          />

          <span
            className="font-sans text-ink-soft transition-colors group-hover:text-navy-900"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Filter
          </span>
        </button>

        <div className="ml-auto">
          <SortDropdown
            value={filters.sort}
            pathname={pathname}
            filters={filters}
          />
        </div>
      </div>

      {pills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {pills.map((pill) => (
            <Pill
              key={`${pill.label}-${pill.href}`}
              label={pill.label}
              href={pill.href}
            />
          ))}
        </div>
      )}
    </div>
  );
}

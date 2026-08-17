"use client";

import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { LocalizedLink } from "@/lib/LocalizedLink";
import { buildCollectionUrl } from "../collection.action";
import type { CollectionListingFilters } from "../collection.types";

const CATEGORIES = [
  { id: "earrings", label: "Earrings" },
  { id: "necklace", label: "Necklace" },
  { id: "choker", label: "Choker" },
  { id: "pendant", label: "Pendant" },
  { id: "ring", label: "Ring" },
  { id: "bracelet", label: "Bracelet" },
  { id: "set", label: "Jewellery Set" },
  { id: "maang-tikka", label: "Maang Tikka" },
  { id: "matha-patti", label: "Matha Patti" },
  { id: "nose-ring", label: "Nose Ring" },
  { id: "anklet", label: "Anklet" },
];

const TYPES = [
  { id: "kundan", label: "Kundan" },
  { id: "polki", label: "Polki" },
  { id: "temple", label: "Temple" },
  { id: "navratna", label: "Navratna" },
  { id: "silver", label: "Silver" },
  { id: "modern", label: "Modern" },
  { id: "meenakari", label: "Meenakari" },
  { id: "pearl", label: "Pearl" },
];

const REGIONS = [
  { id: "rajasthani", label: "Rajasthani" },
  { id: "jodhpuri", label: "Jodhpuri" },
  { id: "jaipuri", label: "Jaipuri" },
  { id: "udaipuri", label: "Udaipuri" },
  { id: "kashmiri", label: "Kashmiri" },
  { id: "maharashtrian", label: "Maharashtrian" },
  { id: "mughal", label: "Mughal" },
  { id: "south-indian", label: "South Indian" },
];

const THEMES = [
  { id: "royal", label: "Royal" },
  { id: "heritage", label: "Heritage" },
  { id: "bridal", label: "Bridal" },
  { id: "modern", label: "Modern" },
  { id: "ethnic", label: "Ethnic" },
  { id: "festive", label: "Festive" },
  { id: "minimal", label: "Minimal" },
  { id: "statement", label: "Statement" },
];

const MATERIALS = [
  { id: "imitation", label: "Imitation" },
  { id: "silver", label: "Silver" },
  { id: "gold-plated", label: "Gold Plated" },
  { id: "oxidised", label: "Oxidised" },
  { id: "rose-gold", label: "Rose Gold" },
  { id: "rhodium", label: "Rhodium" },
];

const SPECIALS = [
  { id: "bestseller", label: "Best Sellers" },
  { id: "sale", label: "On Sale" },
  { id: "exclusive", label: "Exclusive" },
];

type FilterKey =
  | "category"
  | "type"
  | "region"
  | "theme"
  | "material"
  | "special";

type FilterSidebarProps = {
  filters: CollectionListingFilters;
  pathname?: string;
  open?: boolean;
  onClose?: () => void;
  isCollectionPage?: boolean;
};

function toggleValue(current: string[], value: string) {
  return current.includes(value)
    ? current.filter((item) => item !== value)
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
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-navy-900/8 py-5">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group flex w-full cursor-pointer items-center justify-between"
      >
        <span
          className="font-sans font-medium text-navy-900 transition-colors group-hover:text-gold-700"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </span>

        <ChevronDown
          size={14}
          className={cn(
            "text-ink-muted transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all",
          open ? "mt-4 max-h-[1000px]" : "max-h-0",
        )}
        style={{
          transitionDuration: "350ms",
          transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
        }}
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
  items: { id: string; label: string }[];
  selected: string[];
  filterKey: FilterKey;
  filters: CollectionListingFilters;
  pathname: string;
}) {
  return (
    <div className="space-y-0.5">
      {items.map((item) => {
        const active = selected.includes(item.id);

        const href = buildCollectionUrl(pathname, filters, {
          [filterKey]: toggleValue(selected, item.id),
          after: null,
          before: null,
        });

        return (
          <LocalizedLink
            key={item.id}
            href={href}
            prefetch
            scroll={false}
            className={cn(
              "flex w-full items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-200",
              active
                ? "bg-navy-900 text-ivory"
                : "text-ink-soft hover:bg-navy-900/4 hover:text-navy-900",
            )}
          >
            <span className="font-sans" style={{ fontSize: "0.8125rem" }}>
              {item.label}
            </span>

            {active && <div className="h-1.5 w-1.5 rounded-full bg-gold-400" />}
          </LocalizedLink>
        );
      })}
    </div>
  );
}

function SidebarBody({
  filters,
  pathname,
  onClose,
  isCollectionPage,
}: {
  filters: CollectionListingFilters;
  pathname: string;
  onClose?: () => void;
  isCollectionPage?: boolean;
}) {
  const clearUrl = buildCollectionUrl(pathname, {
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
  });

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-navy-900/8 pb-5">
        <span
          className="font-sans font-medium text-navy-900"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Refine
        </span>

        <div className="flex items-center gap-3">
          <LocalizedLink
            href={clearUrl}
            prefetch
            scroll={false}
            className="font-sans text-gold-700 transition-colors hover:text-gold-600"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Clear all
          </LocalizedLink>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-navy-900/5"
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
            selected={filters.category}
            filterKey="category"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        {!isCollectionPage && (
          <FilterSection title="Style">
            <MultiSelectGroup
              items={TYPES}
              selected={filters.type}
              filterKey="type"
              filters={filters}
              pathname={pathname}
            />
          </FilterSection>
        )}

        <FilterSection title="Region">
          <MultiSelectGroup
            items={REGIONS}
            selected={filters.region}
            filterKey="region"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Theme">
          <MultiSelectGroup
            items={THEMES}
            selected={filters.theme}
            filterKey="theme"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Material">
          <MultiSelectGroup
            items={MATERIALS}
            selected={filters.material}
            filterKey="material"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Special" defaultOpen={false}>
          <MultiSelectGroup
            items={SPECIALS}
            selected={filters.special}
            filterKey="special"
            filters={filters}
            pathname={pathname}
          />
        </FilterSection>

        <FilterSection title="Availability">
          <LocalizedLink
            href={buildCollectionUrl(pathname, filters, {
              available: filters.available === true ? null : true,
              after: null,
              before: null,
            })}
            prefetch
            scroll={false}
            className={cn(
              "flex w-full items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-200",
              filters.available === true
                ? "bg-navy-900 text-ivory"
                : "text-ink-soft hover:bg-navy-900/4 hover:text-navy-900",
            )}
          >
            <span className="font-sans" style={{ fontSize: "0.8125rem" }}>
              Available Now
            </span>

            {filters.available === true && (
              <div className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            )}
          </LocalizedLink>
        </FilterSection>

        <FilterSection title="Price">
          <div className="space-y-0.5">
            {[
              {
                label: "Under ₹10,000",
                min: null,
                max: 10000,
              },
              {
                label: "₹10,000 – ₹25,000",
                min: 10000,
                max: 25000,
              },
              {
                label: "₹25,000 – ₹50,000",
                min: 25000,
                max: 50000,
              },
              {
                label: "Above ₹50,000",
                min: 50000,
                max: null,
              },
            ].map((range) => {
              const active =
                filters.minPrice === range.min &&
                filters.maxPrice === range.max;

              return (
                <LocalizedLink
                  key={range.label}
                  href={buildCollectionUrl(pathname, filters, {
                    minPrice: range.min,
                    maxPrice: range.max,
                    after: null,
                    before: null,
                  })}
                  prefetch
                  scroll={false}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2.5 transition-all duration-200",
                    active
                      ? "bg-navy-900 text-ivory"
                      : "text-ink-soft hover:bg-navy-900/4 hover:text-navy-900",
                  )}
                >
                  <span className="font-sans" style={{ fontSize: "0.8125rem" }}>
                    {range.label}
                  </span>

                  {active && (
                    <div className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  )}
                </LocalizedLink>
              );
            })}
          </div>
        </FilterSection>
      </div>
    </div>
  );
}

export function FilterSidebar({
  filters,
  pathname = "/collections/all",
  open = false,
  onClose,
  isCollectionPage = false,
}: FilterSidebarProps) {
  return (
    <>
      <aside className="sticky top-24 hidden max-h-[calc(100vh-6rem)] w-56 flex-shrink-0 self-start overflow-y-auto scrollbar-hide lg:block">
        <SidebarBody
          filters={filters}
          pathname={pathname}
          isCollectionPage={isCollectionPage}
        />
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 flex max-h-[88vh] flex-col rounded-t-3xl bg-ivory px-6 pb-6 pt-4 lg:hidden",
          open ? "translate-y-0" : "translate-y-full",
        )}
        style={{
          transition: "transform 400ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-pearl" />

        <div className="flex-1 overflow-y-auto">
          <SidebarBody
            filters={filters}
            pathname={pathname}
            onClose={onClose}
            isCollectionPage={isCollectionPage}
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full flex-shrink-0 rounded-xl bg-navy-900 py-4 font-sans font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-navy-800"
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
          }}
        >
          View Results
        </button>
      </div>
    </>
  );
}

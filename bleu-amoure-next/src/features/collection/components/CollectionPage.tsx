"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import type { CollectionListingModel } from "../collection.types";
import { SortBar } from "./SortBar";

import { ProductCard } from "@/features/product/components/ProductCard";
import { buildNextPageUrl, buildPreviousPageUrl } from "../collection.action";
import { FilterSidebar } from "./FilterSidebar";
import { EmptyState } from "./EmptyState";
import { CollectionPagination } from "./CollectionPagination";

type CollectionPageProps = {
  data: CollectionListingModel;
};

export function CollectionPage({ data }: CollectionPageProps) {
  const [filterOpen, setFilterOpen] = useState(false);

  const { products, filters, pageInfo } = data;

  const pathname = "/collections/all";

  const nextPageUrl =
    pageInfo.hasNextPage && pageInfo.endCursor
      ? buildNextPageUrl(pathname, filters, pageInfo.endCursor)
      : null;

  const previousPageUrl =
    pageInfo.hasPreviousPage && pageInfo.startCursor
      ? buildPreviousPageUrl(pathname, filters, pageInfo.startCursor)
      : null;

  return (
    <div className="min-h-screen bg-ivory">
      <div className="container-bleu py-6 lg:py-14">
        <div className="flex items-start gap-10 lg:gap-14">
          <FilterSidebar
            filters={filters}
            pathname={pathname}
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
          />

          <div className="min-w-0 flex-1">
            <SortBar
              filters={filters}
              pathname={pathname}
              onFilterOpen={() => setFilterOpen(true)}
            />

            {products.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                <div
                  className={cn(
                    "grid gap-x-5 gap-y-12",
                    "grid-cols-2 lg:grid-cols-4",
                  )}
                >
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      loading={index < 8 ? "eager" : "lazy"}
                    />
                  ))}
                </div>

                <CollectionPagination
                  previousUrl={previousPageUrl}
                  nextUrl={nextPageUrl}
                />

                {!pageInfo.hasNextPage && products.length > 0 && (
                  <div className="mt-10 text-center">
                    <div className="flex items-center justify-center gap-4 opacity-20">
                      <div className="h-px w-14 bg-gold-500" />

                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M6 1L7 4.5H11L8 6.5L9 10L6 8L3 10L4 6.5L1 4.5H5L6 1Z"
                          stroke="#C9A84C"
                          strokeWidth="0.75"
                          fill="none"
                        />
                      </svg>

                      <div className="h-px w-14 bg-gold-500" />
                    </div>

                    <p
                      className="mt-3 font-sans text-ink-muted"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {products.length}{" "}
                      {products.length === 1 ? "piece" : "pieces"}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

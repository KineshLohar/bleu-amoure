"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import type { CollectionListingModel } from "../collection.types";
import { buildNextPageUrl, buildPreviousPageUrl } from "../collection.action";

import { CollectionPagination } from "./CollectionPagination";
import { EmptyState } from "./EmptyState";
import { FilterSidebar } from "./FilterSidebar";
import { SortBar } from "./SortBar";

import { ProductCard } from "@/features/product/components/ProductCard";
import { CollectionHero } from "./CollectionHero";

type CollectionHandlePageProps = {
  data: CollectionListingModel;
  pathname: string;
};

export function CollectionHandlePage({
  data,
  pathname,
}: CollectionHandlePageProps) {
  const [filterOpen, setFilterOpen] = useState(false);
console.log("DATA COLLECTION ", data);

  const { collection, products, filters, pageInfo } = data;

  if (!collection) {
    return null;
  }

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
      <div className="">
        {collection ? (
          <CollectionHero
            collection={collection}
            productCount={products.length}
          />
        ) : null}

        <div className="flex items-start gap-10 lg:gap-12 container-bleu py-10 lg:py-12">
          <FilterSidebar
            filters={filters}
            pathname={pathname}
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            isCollectionPage
          />

          <div className="min-w-0 flex-1">
            <SortBar
              filters={filters}
              pathname={pathname}
              onFilterOpen={() => setFilterOpen(true)}
            />

            {products.length === 0 ? (
              <EmptyState clearUrl={pathname} />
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

                {!pageInfo.hasNextPage && (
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
                      style={{
                        fontSize: "0.8rem",
                      }}
                    >
                      {products.length}{" "}
                      {products.length === 1 ? "piece" : "pieces"} in{" "}
                      {collection.title}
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

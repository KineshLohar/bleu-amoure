"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { ProductDetailImage } from "../product-detail.types";

type ProductGalleryProps = {
  images: ProductDetailImage[];
  title: string;
  selectedImageUrl?: string | null;
};

export function ProductGallery({
  images,
  title,
  selectedImageUrl,
}: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({
    x: 50,
    y: 50,
  });

  const mainRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef(0);

  useEffect(() => {
    if (!selectedImageUrl) {
      return;
    }

    const index = images.findIndex(
      (image) => image.url === selectedImageUrl,
    );

    if (index >= 0) {
      setActive(index);
    }
  }, [images, selectedImageUrl]);

  if (!images.length) {
    return (
      <div className="aspect-[4/5] rounded-2xl bg-ivory-dark" />
    );
  }

  function previous() {
    setActive(
      (current) =>
        (current - 1 + images.length) % images.length,
    );
  }

  function next() {
    setActive(
      (current) =>
        (current + 1) % images.length,
    );
  }

  function handleMouseMove(
    event: React.MouseEvent<HTMLDivElement>,
  ) {
    if (!mainRef.current) {
      return;
    }

    const rect =
      mainRef.current.getBoundingClientRect();

    setZoomPosition({
      x:
        ((event.clientX - rect.left) / rect.width) *
        100,
      y:
        ((event.clientY - rect.top) / rect.height) *
        100,
    });
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:gap-5">
      <div className="order-2 flex gap-2.5 overflow-x-auto scrollbar-hide lg:order-1 lg:w-20 lg:max-h-[680px] lg:flex-col lg:overflow-y-auto">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
            className={cn(
              "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all lg:h-20 lg:w-full",
              index === active
                ? "border-navy-900 opacity-100"
                : "border-transparent opacity-50 hover:opacity-80",
            )}
          >
            <Image
              src={image.url}
              alt={image.altText ?? title}
              fill
              sizes="80px"
              className="object-cover"
              unoptimized
            />
          </button>
        ))}
      </div>

      <div className="order-1 relative flex-1 lg:order-2">
        <div
          ref={mainRef}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ivory-dark"
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={(event) => {
            touchStart.current =
              event.touches[0]?.clientX ?? 0;
          }}
          onTouchEnd={(event) => {
            const delta =
              touchStart.current -
              (event.changedTouches[0]?.clientX ?? 0);

            if (Math.abs(delta) > 40) {
              delta > 0 ? next() : previous();
            }
          }}
        >
          {images.map((image, index) => (
            <Image
              key={image.id}
              src={image.url}
              alt={image.altText ?? title}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
              className={cn(
                "absolute inset-0 object-cover transition-all duration-500",
                index === active
                  ? "opacity-100"
                  : "pointer-events-none scale-[1.02] opacity-0",
                zoomed &&
                  index === active &&
                  "scale-150",
              )}
              style={
                zoomed && index === active
                  ? {
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      transitionDuration: "0ms",
                    }
                  : undefined
              }
            />
          ))}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={previous}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-navy-900 backdrop-blur-sm lg:hidden"
              >
                ←
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-navy-900 backdrop-blur-sm lg:hidden"
              >
                →
              </button>

              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 lg:hidden">
                {images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`View image ${index + 1}`}
                    className={cn(
                      "h-1.5 rounded-full bg-white transition-all",
                      index === active
                        ? "w-5"
                        : "w-1.5 opacity-40",
                    )}
                  />
                ))}
              </div>
            </>
          )}

          {!zoomed && (
            <div className="absolute bottom-4 right-4 hidden rounded-full bg-white/60 px-3 py-1.5 text-[0.65rem] tracking-[0.06em] text-ink-soft backdrop-blur-sm lg:block">
              Hover to zoom
            </div>
          )}
        </div>

        <div className="absolute right-4 top-4 hidden rounded-full bg-white/60 px-3 py-1.5 text-[0.65rem] tabular-nums text-ink-soft backdrop-blur-sm lg:block">
          {active + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}
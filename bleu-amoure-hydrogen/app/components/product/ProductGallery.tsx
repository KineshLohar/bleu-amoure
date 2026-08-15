/**
 * PRODUCT GALLERY — Bleu Amoure
 * Editorial image gallery: large main image + thumbnail strip
 * Desktop: thumbnails left, main image right
 * Mobile: swipeable horizontal scroll
 */

import {useState, useRef, useEffect} from 'react';
import {cn} from '~/lib/utils';

import type {
  ProductMediaModel,
} from '~/lib/product/detail/product.detail.types';

interface ProductGalleryProps {
  images: ProductMediaModel[];
  title: string;
  selectedImageUrl?: string | null;
}

export function ProductGallery({images, title, selectedImageUrl}: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({x: 50, y: 50});
  const mainRef = useRef<HTMLDivElement>(null);

  // Touch swipe for mobile
  const touchStart = useRef<number>(0);

  useEffect(() => {
    if (
      !selectedImageUrl
    ) {
      return;
    }

    const index =
      images.findIndex(
        (img) =>
          img.url ===
        selectedImageUrl,
      );

    if (index >= 0) {
      setActive(index);
    }
  }, [
    selectedImageUrl,
    images,
  ]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({x, y});
  };

  const prev = () => setActive((v) => (v - 1 + images.length) % images.length);
  const next = () => setActive((v) => (v + 1) % images.length);

  if (!images.length) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">

      {/* ── Thumbnail strip — desktop left, mobile bottom ────── */}
      <div className="order-2 lg:order-1 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-y-auto scrollbar-hide lg:w-20 lg:max-h-[680px]">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              'flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200',
              'w-16 h-16 lg:w-full lg:h-20',
              i === active
                ? 'border-navy-900 opacity-100'
                : 'border-transparent opacity-50 hover:opacity-80',
            )}
          >
            <img
              src={img.url}
              alt={img.altText || title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* ── Main image ───────────────────────────────────────── */}
      <div className="order-1 lg:order-2 flex-1 relative">
        <div
          ref={mainRef}
          className={cn(
            'relative rounded-2xl overflow-hidden bg-ivory-dark cursor-zoom-in select-none',
            'aspect-[4/5]',
          )}
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const delta = touchStart.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 40) delta > 0 ? next() : prev();
          }}
        >
          {/* Images — crossfade */}
          {images.map((img, i) => (
            <img
              key={img.id}
              src={img.url}
              alt={img.altText || title}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={cn(
                'absolute inset-0 w-full h-full object-cover transition-all duration-500',
                i === active
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.02]',
                // Zoom transform on hover
                zoomed && i === active && 'scale-150',
              )}
              style={
                zoomed && i === active
                  ? {transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transitionDuration: '0ms'}
                  : undefined
              }
            />
          ))}

          {/* Mobile prev/next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                className="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-navy-900 hover:bg-white transition-colors"
              >
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                  <path d="M14 4H2M5.5 1L1 4L5.5 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={next}
                aria-label="Next image"
                className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-navy-900 hover:bg-white transition-colors"
              >
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                  <path d="M0 4H12M8.5 1L13 4L8.5 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Mobile dot indicators */}
              <div className="lg:hidden absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={cn(
                      'h-1 rounded-full transition-all duration-300 bg-white',
                      i === active ? 'w-5 opacity-100' : 'w-1.5 opacity-40',
                    )}
                  />
                ))}
              </div>
            </>
          )}

          {/* Zoom hint — desktop only */}
          {!zoomed && (
            <div className="hidden lg:flex absolute bottom-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-sm">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="5" cy="5" r="4" stroke="#4A4A4A" strokeWidth="1" />
                <path d="M8.5 8.5L11 11" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />
                <path d="M3 5h4M5 3v4" stroke="#4A4A4A" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <span className="font-sans text-ink-soft" style={{fontSize: '0.65rem', letterSpacing: '0.06em'}}>
                Hover to zoom
              </span>
            </div>
          )}
        </div>

        {/* Image counter */}
        <div className="hidden lg:flex absolute top-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-sm">
          <span className="font-sans text-ink-soft tabular-nums" style={{fontSize: '0.65rem'}}>
            {active + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}
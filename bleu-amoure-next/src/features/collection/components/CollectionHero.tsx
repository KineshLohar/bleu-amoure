
import type { CollectionModel } from "@/features/collection/collection.types";
import { LocalizedLink } from "@/lib/LocalizedLink";

interface CollectionHeroProps {
  collection: CollectionModel & {
    subtitle?: string | null;
    philosophy?: string | null;
  };
  productCount?: number;
}

function inferEyebrow(subtitle: string | null | undefined) {
  if (subtitle) {
    return subtitle;
  }

  return "Collection";
}

export function CollectionHero({
  collection,
  productCount,
}: CollectionHeroProps) {
  const eyebrow = inferEyebrow(collection.subtitle);

  const hasImage = !!collection.image;

  return (
    <section
      className="relative w-full overflow-hidden bg-navy-950"
      style={{
        height: "clamp(520px, 80vh, 720px)",
      }}
    >
      {hasImage ? (
        <div className="absolute inset-0">
          <img
            src={collection.image!.url}
            alt={
              collection.image?.altText ??
              collection.title
            }
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      ) : null}

      <div
        className="absolute inset-0"
        style={{
          background: hasImage
            ? "linear-gradient(to right, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.42) 55%, rgba(10,22,40,0.08) 100%)"
            : "linear-gradient(135deg, #0A1628 0%, #13233C 50%, #0A1628 100%)",
        }}
      />

      <div className="absolute left-0 right-0 top-6 z-10">
        <div className="container-bleu">
          <div className="flex items-center gap-2">
            <LocalizedLink
              href="/collections"
              className="font-sans text-ivory/40 transition-colors hover:text-ivory/70"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
              }}
            >
              Collections
            </LocalizedLink>

            <span
              className="text-ivory/25"
              style={{
                fontSize: "0.7rem",
              }}
            >
              /
            </span>

            <span
              className="font-sans text-ivory/60"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
              }}
            >
              {collection.title}
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-full items-end pb-16">
        <div className="container-bleu">
          <div
            className="max-w-2xl"
            style={{
              animation:
                "heroEnter 0.9s cubic-bezier(0.16,1,0.3,1) both",
            }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-8 bg-gold-500/50" />

              <span
                className="font-sans uppercase text-gold-400/90"
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.3em",
                }}
              >
                {eyebrow}
              </span>
            </div>

            <h1
              className="mb-5 font-serif font-light leading-[1.08] tracking-tight text-ivory"
              style={{
                fontSize:
                  "clamp(2.25rem, 5.5vw, 5rem)",
                textShadow:
                  "0 2px 24px rgba(10,22,40,0.4)",
              }}
            >
              {collection.title}
            </h1>

            {collection.description ? (
              <p
                className="mb-8 font-sans font-light text-ivory/50"
                style={{
                  fontSize: "0.9375rem",
                  lineHeight: 1.7,
                  maxWidth: "40ch",
                }}
              >
                {collection.description}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
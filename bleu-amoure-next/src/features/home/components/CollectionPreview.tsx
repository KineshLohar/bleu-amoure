import { LocalizedLink } from "@/lib/LocalizedLink";
import Image from "next/image";

interface Collection {
  id: string;
  name: string;
  handle: string;
  one_line: string;
  image: string;
  imagePosition?: string;
}

const COLLECTIONS: Collection[] = [
  {
    id: "kundan",
    name: "Kundan",
    handle: "kundan",
    one_line: "Regal. Deliberate. Uncompromising.",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1600&h=2000&fit=crop&q=95",
    imagePosition: "center 30%",
  },
  {
    id: "temple",
    name: "Temple",
    handle: "temple",
    one_line: "Rooted in devotion. Worn in life.",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center 20%",
  },
  {
    id: "modern",
    name: "Modern",
    handle: "modern",
    one_line: "Restraint as a form of power.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center",
  },
];

export function CollectionPreview() {
  return (
    <section className="bg-ivory-dark py-24 lg:py-32">
      <div className="container-bleu">
        {/* Header */}
        <div className="mb-14">
          <h2
            className="font-serif text-navy-900 tracking-tight"
            style={{
              fontSize: "clamp(2.5rem, 4vw, 3.5rem)",
              lineHeight: 1.1,
            }}
          >
            Worlds Worth
            <br />
            <em className="not-italic text-gold-600">Entering.</em>
          </h2>
        </div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-start">
          {/* Large */}
          <div className="col-span-5 row-span-2 h-[760px]">
            <CollectionCard collection={COLLECTIONS[0]} size="large" />
          </div>

          {/* Top right */}
          <div className="col-span-7 h-[370px]">
            <CollectionCard collection={COLLECTIONS[1]} size="medium" />
          </div>

          {/* Bottom right */}
          <div className="col-span-7 h-[370px]">
            <CollectionCard collection={COLLECTIONS[2]} size="medium" />
          </div>
        </div>

        {/* Mobile / Tablet */}
        <div className="lg:hidden space-y-4">
          {COLLECTIONS.map((collection) => (
            <div key={collection.id} className="h-[420px]">
              <CollectionCard collection={collection} size="medium" />
            </div>
          ))}
        </div>

        {/* Footer link */}
        <div className="text-center mt-12">
          <LocalizedLink
            href="/collections/all"
            className="group inline-flex items-center gap-4"
          >
            <span
              className="font-sans text-ink/70 group-hover:text-gold-700 border-b border-ink-muted/70 group-hover:border-gold-500/50 pb-0.5 transition-all duration-300"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              All Collections
            </span>

            <svg
              width="16"
              height="8"
              viewBox="0 0 16 8"
              fill="none"
              className="text-ink/70 group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300"
            >
              <path
                d="M0 4H14M10 1L14.5 4L10 7"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  collection,
  size,
}: {
  collection: Collection;
  size: "large" | "medium";
}) {
  return (
    <LocalizedLink
      href={`/collections/${collection.handle}`}
      className="group relative flex flex-col justify-end w-full h-full rounded-2xl overflow-hidden"
    >
      {/* Image */}
      <Image
        src={collection.image}
        alt={collection.name}
        fill
        sizes={
          size === "large"
            ? "(min-width: 1024px) 41.67vw, 100vw"
            : "(min-width: 1024px) 58.33vw, 100vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        style={{
          objectPosition: collection.imagePosition ?? "center",
          transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
        }}
      />

      {/* Gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(10,22,40,0.92) 0%, rgba(10,22,40,0.35) 40%, rgba(10,22,40,0.05) 100%)",
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 ${
          size === "large" ? "p-8 lg:p-10" : "p-6 lg:p-8"
        }`}
      >
        <div className="flex items-end justify-between">
          <div>
            <p
              className="font-sans text-ivory/70 mb-2"
              style={{
                fontSize: "0.625rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
              }}
            >
              {collection.one_line}
            </p>

            <h3
              className="font-serif text-ivory tracking-tight group-hover:text-gold-200 transition-colors duration-300"
              style={{
                fontSize:
                  size === "large"
                    ? "clamp(2rem, 3.5vw, 3rem)"
                    : "clamp(1.5rem, 2.5vw, 2rem)",
                lineHeight: 1.1,
              }}
            >
              {collection.name}
            </h3>
          </div>

          {/* Enter arrow */}
          <div className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 flex-shrink-0 ml-6">
            <div className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center">
              <svg
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
                className="text-gold-400"
              >
                <path
                  d="M0 4H12M8 1L12.5 4L8 7"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Gold line on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden">
        <div
          className="h-full w-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
          style={{
            transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
          }}
        />
      </div>
    </LocalizedLink>
  );
}
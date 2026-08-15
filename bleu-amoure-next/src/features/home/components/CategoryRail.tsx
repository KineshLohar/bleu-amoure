import { LocalizedLink } from "@/lib/LocalizedLink";
import Image from "next/image";

interface Category {
  id: string;
  name: string;
  href: string;
  image: string;
  imagePosition?: string;
  span?: "normal" | "wide" | "tall";
}

const CATEGORIES: Category[] = [
  {
    id: "earrings",
    name: "Earrings",
    href: "/collections/all?category=earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center 30%",
    span: "normal",
  },
  {
    id: "necklaces",
    name: "Necklaces",
    href: "/collections/all?category=necklaces",
    image:
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center 20%",
    span: "tall",
  },
  {
    id: "bangles",
    name: "Bangles",
    href: "/collections/all?category=bangles",
    image:
      "https://images.unsplash.com/photo-1602173574767-37c590cd1ae3?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center",
    span: "normal",
  },
  {
    id: "rings",
    name: "Rings",
    href: "/collections/all?category=rings",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center 40%",
    span: "wide",
  },
  {
    id: "sets",
    name: "Sets",
    href: "/collections/all?category=sets",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center",
    span: "normal",
  },
  {
    id: "bracelets",
    name: "Bracelets",
    href: "/collections/all?category=bracelets",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center",
    span: "normal",
  },
  {
    id: "maangtika",
    name: "Maangtika",
    href: "/collections/all?category=maangtika",
    image:
      "https://images.unsplash.com/photo-1573408301185-9521e7d27e13?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center 25%",
    span: "tall",
  },
  {
    id: "anklets",
    name: "Anklets",
    href: "/collections/all?category=anklets",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&h=1100&fit=crop&q=95",
    imagePosition: "center",
    span: "normal",
  },
];

export function CategoryRail() {
  return (
    <section className="bg-ivory-dark py-24 lg:py-28">
      <div className="container-bleu mb-14">
        <div className="flex items-end justify-between">
          <div>
            <h2
              className="font-serif text-navy-900 tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1 }}
            >
              Every Category.
              <br />
              <em className="not-italic text-gold-600">All Collections.</em>
            </h2>
          </div>

          <LocalizedLink
            href="/collections/all"
            className="hidden md:flex items-center gap-3 group pb-1"
          >
            <span
              className="font-sans text-ink-muted group-hover:text-gold-700 transition-colors border-b border-ink-muted/30 group-hover:border-gold-500/50 pb-0.5"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              View All
            </span>
            <svg
              width="16"
              height="8"
              viewBox="0 0 16 8"
              fill="none"
              className="text-ink-muted group-hover:text-gold-600 group-hover:translate-x-1 transition-all duration-300"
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

      {/* ── Desktop — editorial asymmetric grid ────────────────── */}
      <div className="hidden lg:block container-bleu">
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: "repeat(12, 1fr)",
            gridTemplateRows: "repeat(2, 340px)",
          }}
        >
          {/* Earrings — col 1–3, row 1 */}
          <CategoryCell
            category={CATEGORIES[0]}
            style={{ gridColumn: "1 / 4", gridRow: "1 / 2" }}
          />
          {/* Necklaces — col 4–6, row 1–2 tall */}
          <CategoryCell
            category={CATEGORIES[1]}
            style={{ gridColumn: "4 / 7", gridRow: "1 / 3" }}
          />
          {/* Bangles — col 7–9, row 1 */}
          <CategoryCell
            category={CATEGORIES[2]}
            style={{ gridColumn: "7 / 10", gridRow: "1 / 2" }}
          />
          {/* Rings — col 10–13, row 1 */}
          <CategoryCell
            category={CATEGORIES[3]}
            style={{ gridColumn: "10 / 13", gridRow: "1 / 2" }}
          />

          {/* Sets — col 1–3, row 2 */}
          <CategoryCell
            category={CATEGORIES[4]}
            style={{ gridColumn: "1 / 4", gridRow: "2 / 3" }}
          />
          {/* Bracelets — col 7–9, row 2 */}
          <CategoryCell
            category={CATEGORIES[5]}
            style={{ gridColumn: "7 / 9", gridRow: "2 / 3" }}
          />
          {/* Maangtika — col 9–11, row 2 */}
          <CategoryCell
            category={CATEGORIES[6]}
            style={{ gridColumn: "9 / 11", gridRow: "2 / 3" }}
          />
          {/* Anklets — col 11–13, row 2 */}
          <CategoryCell
            category={CATEGORIES[7]}
            style={{ gridColumn: "11 / 13", gridRow: "2 / 3" }}
          />
        </div>
      </div>

      {/* ── Mobile / Tablet — clean 2-col grid ─────────────────── */}
      <div className="lg:hidden container-bleu">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <CategoryCell
              key={cat.id}
              category={cat}
              className="aspect-[3/4]"
            />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="text-center mt-8">
          <LocalizedLink
            href="/collections/all"
            className="inline-flex items-center gap-3 group"
          >
            <span
              className="font-sans text-ink-muted group-hover:text-gold-700 transition-colors border-b border-ink-muted/30 group-hover:border-gold-500/50 pb-0.5"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              View All Categories
            </span>
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}

function CategoryCell({
  category,
  style,
  className,
  priority,
}: {
  category: Category;
  style?: React.CSSProperties;
  className?: string;
  priority?: boolean;
}) {
  return (
    <LocalizedLink
      href={category.href}
      style={style}
      className={`group relative overflow-hidden rounded-xl bg-navy-950 block ${className ?? ""}`}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        priority={priority}
        sizes="
          (min-width: 1024px) 25vw,
          (min-width: 640px) 33vw,
          50vw
        "
        className="
          object-cover
          transition-transform
          duration-700
          ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:scale-[1.04]
        "
        style={{
          objectPosition: category.imagePosition ?? "center",
        }}
      />

      {/* Dark vignette — bottom heavy */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(to top, rgba(10,22,40,0.82) 0%, rgba(10,22,40,0.18) 45%, rgba(10,22,40,0) 100%)",
        }}
      />

      {/* Gold line — slides in from left on hover */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
          style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
        />
      </div>

      {/* Name */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-end justify-between">
          <h3
            className="font-serif text-ivory font-light tracking-tight group-hover:text-gold-200 transition-colors duration-300"
            style={{
              fontSize: "clamp(1.1rem, 2vw, 1.625rem)",
              lineHeight: 1.1,
            }}
          >
            {category.name}
          </h3>

          {/* Arrow — appears on hover */}
          <div className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <svg
              width="20"
              height="10"
              viewBox="0 0 20 10"
              fill="none"
              className="text-gold-400"
            >
              <path
                d="M0 5H18M13 1L18.5 5L13 9"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </LocalizedLink>
  );
}

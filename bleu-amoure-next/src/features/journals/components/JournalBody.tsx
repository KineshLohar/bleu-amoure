import Image from "next/image";

import {
  PortableText,
  type PortableTextComponents,
} from "@portabletext/react";

import {
  urlFor,
} from "@/sanity/lib/image";

const components: PortableTextComponents =
  {
    block: {
      normal: ({
        children,
      }) => (
        <p className="mt-6 font-serif text-[1.05rem] font-light leading-[1.9] text-navy-900/75">
          {children}
        </p>
      ),

      h2: ({
        children,
      }) => (
        <h2 className="mt-14 font-serif text-3xl font-light leading-tight text-navy-900 lg:text-4xl">
          {children}
        </h2>
      ),

      h3: ({
        children,
      }) => (
        <h3 className="mt-10 font-serif text-2xl font-light leading-tight text-navy-900">
          {children}
        </h3>
      ),

      blockquote: ({
        children,
      }) => (
        <blockquote className="my-10 border-l border-gold-500 pl-6 font-serif text-xl font-light italic leading-8 text-navy-900/65">
          {children}
        </blockquote>
      ),
    },

    marks: {
      strong: ({
        children,
      }) => (
        <strong className="font-semibold text-navy-900">
          {children}
        </strong>
      ),

      em: ({
        children,
      }) => (
        <em>{children}</em>
      ),

      link: ({
        children,
        value,
      }) => (
        <a
          href={value?.href}
          target={
            value?.blank
              ? "_blank"
              : undefined
          }
          rel={
            value?.blank
              ? "noreferrer"
              : undefined
          }
          className="text-gold-700 underline underline-offset-4"
        >
          {children}
        </a>
      ),
    },

    list: {
      bullet: ({
        children,
      }) => (
        <ul className="mt-6 list-disc space-y-2 pl-6 font-serif text-[1.05rem] leading-8 text-navy-900/75">
          {children}
        </ul>
      ),

      number: ({
        children,
      }) => (
        <ol className="mt-6 list-decimal space-y-2 pl-6 font-serif text-[1.05rem] leading-8 text-navy-900/75">
          {children}
        </ol>
      ),
    },

    types: {
      image: ({
        value,
      }) => {
        const imageUrl =
          urlFor(value)
            .width(1600)
            .auto("format")
            .url();

        return (
          <figure className="my-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ivory-dark">
              <Image
                src={imageUrl}
                alt={
                  value.alt ??
                  ""
                }
                fill
                sizes="(max-width: 768px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            {value.caption ? (
              <figcaption className="mt-3 text-center font-sans text-xs text-ink-muted">
                {value.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      },
    },
  };

export function JournalBody({
  value,
}: {
  value: unknown[];
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <PortableText
        value={value}
        components={components}
      />
    </div>
  );
}
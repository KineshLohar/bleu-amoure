export const JOURNALS_COUNT_QUERY = `
  count(
    *[
      _type == "journal" &&
      defined(slug.current) &&
      defined(publishedAt) &&
      publishedAt <= now()
    ]
  )
`;

export const JOURNALS_QUERY = `
  *[
    _type == "journal" &&
    defined(slug.current) &&
    defined(publishedAt) &&
    publishedAt <= now()
  ]
  | order(publishedAt desc)
  [$start...$end] {
    _id,
    title,
    slug,
    excerpt,
    author,
    publishedAt,
    coverImage {
      ...,
      "alt": alt
    }
  }
`;

export const JOURNAL_QUERY = `
  *[
    _type == "journal" &&
    slug.current == $slug &&
    defined(publishedAt) &&
    publishedAt <= now()
  ][0] {
    _id,
    title,
    slug,
    excerpt,
    author,
    publishedAt,
    coverImage {
      ...,
      "alt": alt
    },
    body
  }
`;
import "server-only";

import {
  sanityClient,
} from "@/sanity/lib/client";

import {
  JOURNAL_QUERY,
  JOURNALS_COUNT_QUERY,
  JOURNALS_QUERY,
} from "./journal.queries";

import type {
  Journal,
  JournalListItem,
  JournalPagination,
} from "./journal.types";

const PAGE_SIZE = 9;

export async function getJournals(
  requestedPage = 1,
) {
  const total =
    await sanityClient.fetch<number>(
      JOURNALS_COUNT_QUERY,
      {},
      {
        next: {
          revalidate: 60,
        },
      },
    );

  const totalPages = Math.max(
    1,
    Math.ceil(total / PAGE_SIZE),
  );

  const page = Math.min(
    Math.max(
      Number.isFinite(
        requestedPage,
      )
        ? requestedPage
        : 1,
      1,
    ),
    totalPages,
  );

  const start =
    (page - 1) * PAGE_SIZE;

  const end =
    start + PAGE_SIZE;

  const journals =
    await sanityClient.fetch<
      JournalListItem[]
    >(
      JOURNALS_QUERY,
      {
        start,
        end,
      },
      {
        next: {
          revalidate: 60,
        },
      },
    );

  const pagination: JournalPagination = {
    page,
    pageSize: PAGE_SIZE,
    total,
    totalPages,
    hasPrevious: page > 1,
    hasNext: page < totalPages,
  };

  return {
    journals,
    pagination,
  };
}

export async function getJournalBySlug(
  slug: string,
): Promise<Journal | null> {
  return sanityClient.fetch<Journal | null>(
    JOURNAL_QUERY,
    {
      slug,
    },
    {
      next: {
        revalidate: 60,
      },
    },
  );
}
import "server-only";

import {sanityFetch} from "@/sanity/lib/client";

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
  const total = await sanityFetch<number>({
    query: JOURNALS_COUNT_QUERY,
    tags: ["journals"],
  });

  const totalPages = Math.max(
    1,
    Math.ceil(total / PAGE_SIZE),
  );

  const page = Math.min(
    Math.max(
      Number.isFinite(requestedPage)
        ? Math.floor(requestedPage)
        : 1,
      1,
    ),
    totalPages,
  );

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const journals =
    await sanityFetch<JournalListItem[]>({
      query: JOURNALS_QUERY,
      params: {
        start,
        end,
      },
      tags: ["journals"],
    });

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
  return sanityFetch<Journal | null>({
    query: JOURNAL_QUERY,
    params: {
      slug,
    },
    tags: [
      "journals",
      `journal:${slug}`,
    ],
  });
}
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { parseCollectionSearchParams } from "@/features/collection/collection.action";
import { getCollectionListing } from "@/features/collection/collection.service";
import { CollectionHandlePage } from "@/features/collection/components/CollectionHandlePage";

type PageProps = {
  params: Promise<{
    locale: string;
    handle: string;
  }>;
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >;
};

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const paramsData = await searchParams;

  const filters = parseCollectionSearchParams(paramsData);

  const data = await getCollectionListing(filters, handle);

  if (!data.collection) {
    return {
      title: "Collection Not Found | Bleu Amoure",
    };
  }

  return {
    title:
      data.collection.seo.title ??
      `${data.collection.title} | Bleu Amoure`,
    description:
      data.collection.seo.description ??
      data.collection.description ??
      undefined,
  };
}

export default async function CollectionHandlePageRoute({
  params,
  searchParams,
}: PageProps) {
  const { handle } = await params;
  const paramsData = await searchParams;

  if (!handle) {
    notFound();
  }

  const filters = parseCollectionSearchParams(paramsData);

  const data = await getCollectionListing(filters, handle);

  if (!data.collection) {
    notFound();
  }

  return (
    <CollectionHandlePage
      data={data}
      pathname={`/collections/${handle}`}
    />
  );
}
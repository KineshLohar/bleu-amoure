import type { Metadata } from "next";

import { getCollectionListing } from "@/features/collection/collection.service";
import { CollectionPage } from "@/features/collection/components/CollectionPage";
import { parseCollectionSearchParams } from "@/features/collection/collection.action";

export const metadata: Metadata = {
  title: "Bleu Amoure | Collections",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CollectionsAllPage({ searchParams }: PageProps) {
  const params = await searchParams;

  const filters = parseCollectionSearchParams(params);

  const data = await getCollectionListing(filters, "all");

  return <CollectionPage data={data} />;
}

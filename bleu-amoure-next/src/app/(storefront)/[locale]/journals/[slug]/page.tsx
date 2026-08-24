import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { getJournalBySlug } from "@/features/journals/journal.service";
import { JournalArticle } from "@/features/journals/components/JournalArticle";
import { urlFor } from "@/sanity/lib/image";

type JournalPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export async function generateMetadata({
    params,
  }: JournalPageProps): Promise<Metadata> {
    const {
      slug,
    } = await params;
  
    const journal =
      await getJournalBySlug(
        slug,
      );
  
    if (!journal) {
      return {
        title: "Journal | Bleu Amoure",
      };
    }
  
    const coverUrl =
      journal.coverImage
        ? urlFor(
            journal.coverImage,
          )
            .width(1600)
            .height(900)
            .fit("crop")
            .auto("format")
            .url()
        : undefined;
  
    return {
      title: `${journal.title} | Bleu Amoure`,
      description:
        journal.excerpt,
      openGraph: {
        title: journal.title,
        description:
          journal.excerpt,
        images: coverUrl
          ? [coverUrl]
          : undefined,
      },
    };
  }

export default async function JournalDetailPage({ params }: JournalPageProps) {
  const { slug } = await params;

  const journal = await getJournalBySlug(slug);

  if (!journal) {
    notFound();
  }

  return <JournalArticle journal={journal} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getProductDetail } from "@/features/product/product-detail.service";
import { ProductDetailPage } from "@/features/product/components/ProductDetailPage";
import type { ProductDetailSearchParams } from "@/features/product/product-detail.types";

type PageProps = {
  params: Promise<{
    locale: string;
    handle: string;
  }>;
  searchParams: Promise<ProductDetailSearchParams>;
};

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const paramsData = await searchParams;

  const product = await getProductDetail(
    handle,
    paramsData,
  );

  if (!product) {
    return {
      title: "Product Not Found | Bleu Amoure",
    };
  }

  return {
    title:
      product.seo.title ??
      `${product.title} | Bleu Amoure`,
    description:
      product.seo.description ??
      product.description ??
      undefined,
  };
}

export default async function ProductHandlePage({
  params,
  searchParams,
}: PageProps) {
  const { handle } = await params;
  const paramsData = await searchParams;

  if (!handle) {
    notFound();
  }

  const product = await getProductDetail(
    handle,
    paramsData,
  );

  if (!product) {
    notFound();
  }

  return <ProductDetailPage product={product} />;
}
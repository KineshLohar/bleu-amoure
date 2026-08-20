import { NextResponse } from "next/server";

import { getWishlistProducts } from "@/features/wishlist/wishlist-products.service";

type WishlistProductsRequest = {
  variantIds?: unknown;
};

export async function POST(
  request: Request,
) {
  try {
    const body =
      (await request.json()) as WishlistProductsRequest;

    const variantIds = Array.isArray(
      body.variantIds,
    )
      ? body.variantIds.filter(
          (
            id,
          ): id is string =>
            typeof id === "string" &&
            id.length > 0,
        )
      : [];

    if (!variantIds.length) {
      return NextResponse.json({
        success: true,
        products: [],
      });
    }

    const products =
      await getWishlistProducts(
        variantIds,
      );

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error(
      "[WishlistProductsAPI] Failed to load products:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to load wishlist products.",
      },
      {
        status: 500,
      },
    );
  }
}
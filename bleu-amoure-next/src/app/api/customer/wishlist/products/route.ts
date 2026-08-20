import { NextRequest, NextResponse } from "next/server";

import { getWishlistProducts } from "@/features/wishlist/wishlist-products.service";

export async function GET(request: NextRequest) {
  try {
    const ids = request.nextUrl.searchParams.getAll("id");

    if (!ids.length) {
      return NextResponse.json({
        success: true,
        products: [],
      });
    }

    const products = await getWishlistProducts(ids);

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error("[WishlistProductsAPI] Failed to load products:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load wishlist products.",
      },
      { status: 500 },
    );
  }
}
import { NextResponse } from "next/server";

import {
  getWishlistProducts,
} from "@/features/wishlist/wishlist-products.service";

export async function GET(
  request: Request,
) {
  try {
    const url = new URL(
      request.url,
    );

    const ids = url.searchParams
      .getAll("id")
      .filter(Boolean);

    if (!ids.length) {
      return NextResponse.json({
        success: true,
        error: null,
        products: [],
      });
    }

    if (ids.length > 100) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many wishlist items.",
        },
        { status: 400 },
      );
    }

    const products =
      await getWishlistProducts(
        ids,
      );

    return NextResponse.json(
      {
        success: true,
        error: null,
        products,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to load wishlist products.",
      },
      { status: 400 },
    );
  }
}
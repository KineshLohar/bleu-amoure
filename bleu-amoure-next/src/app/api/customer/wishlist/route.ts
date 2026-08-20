import { NextResponse } from "next/server";

import {
  getCustomerWishlist,
  saveCustomerWishlist,
} from "@/features/wishlist/wishlist.service";

import type { WishlistItem } from "@/features/wishlist/wishlist.types";

export async function GET() {
  try {
    const items = await getCustomerWishlist();

    return NextResponse.json(
      {
        success: true,
        error: null,
        items,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "CUSTOMER_NOT_AUTHENTICATED"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "You must be signed in.",
        },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to load wishlist.",
      },
      { status: 400 },
    );
  }
}

export async function PUT(
  request: Request,
) {
  try {
    const body = (await request.json()) as {
      items?: WishlistItem[];
    };

    if (!Array.isArray(body.items)) {
      return NextResponse.json(
        {
          success: false,
          error: "Wishlist items are required.",
        },
        { status: 400 },
      );
    }

    const items = body.items.filter(
      (item): item is WishlistItem =>
        item &&
        item.type === "variant" &&
        typeof item.variantId === "string" &&
        item.variantId.length > 0,
    );

    const saved =
      await saveCustomerWishlist(items);

    return NextResponse.json(
      {
        success: true,
        error: null,
        items: saved,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "CUSTOMER_NOT_AUTHENTICATED"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "You must be signed in.",
        },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to save wishlist.",
      },
      { status: 400 },
    );
  }
}
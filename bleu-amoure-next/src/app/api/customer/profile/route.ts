import { NextResponse } from "next/server";

import {
  updateCustomerProfile,
} from "@/features/customer/customer-account.service";

export async function PUT(
  request: Request,
) {
  try {
    const body =
      await request.json();

    const firstName =
      typeof body.firstName ===
      "string"
        ? body.firstName.trim()
        : "";

    const lastName =
      typeof body.lastName ===
      "string"
        ? body.lastName.trim()
        : "";

    const acceptsMarketing =
      body.acceptsMarketing ===
      true;

    /* ---------------------------------------------------------------------- */
    /* Validation                                                             */
    /* ---------------------------------------------------------------------- */

    if (
      firstName.length < 2
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "First name must be at least 2 characters.",
          customer: null,
        },
        {
          status: 400,
        },
      );
    }

    if (
      lastName.length < 2
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Last name must be at least 2 characters.",
          customer: null,
        },
        {
          status: 400,
        },
      );
    }

    /* ---------------------------------------------------------------------- */
    /* Update Shopify customer                                                */
    /* ---------------------------------------------------------------------- */

    const customer =
      await updateCustomerProfile({
        firstName,
        lastName,
        acceptsMarketing,
      });

    return NextResponse.json(
      {
        success: true,
        error: null,
        customer,
      },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store",
        },
      },
    );
  } catch (error) {
    console.error(
      "[PUT /api/customer/profile]",
      error,
    );

    /* ---------------------------------------------------------------------- */
    /* Authentication                                                         */
    /* ---------------------------------------------------------------------- */

    if (
      error instanceof Error &&
      error.message ===
        "CUSTOMER_NOT_AUTHENTICATED"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "You must be signed in to update your profile.",
          customer: null,
        },
        {
          status: 401,
        },
      );
    }

    /* ---------------------------------------------------------------------- */
    /* Generic failure                                                        */
    /* ---------------------------------------------------------------------- */

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Profile update failed.",
        customer: null,
      },
      {
        status: 400,
      },
    );
  }
}
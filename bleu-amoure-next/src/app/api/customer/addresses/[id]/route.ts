import { NextResponse } from "next/server";

import {
  deleteCustomerAddress,
  setDefaultCustomerAddress,
  updateCustomerAddress,
} from "@/features/addresses/addresses.service";

import type { AddressInput } from "@/features/addresses/address.types";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Address ID is required.",
        },
        { status: 400 },
      );
    }

    const body = (await request.json()) as Partial<AddressInput>;

    if (body.defaultAddress === true && !body.address1) {
      const address = await setDefaultCustomerAddress(id);

      return NextResponse.json(
        {
          success: true,
          error: null,
          address,
        },
        {
          status: 200,
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    }

    const address = await updateCustomerAddress(id, {
      firstName: typeof body.firstName === "string" ? body.firstName : "",
      lastName: typeof body.lastName === "string" ? body.lastName : "",
      address1: typeof body.address1 === "string" ? body.address1 : "",
      address2: typeof body.address2 === "string" ? body.address2 : "",
      city: typeof body.city === "string" ? body.city : "",
      zoneCode: typeof body.zoneCode === "string" ? body.zoneCode : "",
      territoryCode:
        typeof body.territoryCode === "string" ? body.territoryCode : "",
      zip: typeof body.zip === "string" ? body.zip : "",
      phoneNumber: typeof body.phoneNumber === "string" ? body.phoneNumber : "",
      defaultAddress: body.defaultAddress === true,
    });

    return NextResponse.json(
      {
        success: true,
        error: null,
        address,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("[PUT /api/customer/addresses/:id]", error);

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
          error instanceof Error ? error.message : "Failed to update address.",
      },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Address ID is required.",
        },
        { status: 400 },
      );
    }

    const deletedAddressId = await deleteCustomerAddress(id);

    return NextResponse.json(
      {
        success: true,
        error: null,
        deletedAddressId,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("[DELETE /api/customer/addresses/:id]", error);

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
          error instanceof Error ? error.message : "Failed to delete address.",
      },
      { status: 400 },
    );
  }
}

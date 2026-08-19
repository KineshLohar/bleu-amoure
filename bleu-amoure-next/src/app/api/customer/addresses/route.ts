import { NextResponse } from "next/server";

import {
  createCustomerAddress,
  getCustomerAddresses,
} from "@/features/addresses/addresses.service";

import type { AddressInput } from "@/features/addresses/address.types";

export async function GET() {
  try {
    const result = await getCustomerAddresses();

    return NextResponse.json(
      {
        success: true,
        error: null,
        ...result,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("[GET /api/customer/addresses]", error);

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
          error instanceof Error ? error.message : "Failed to load addresses.",
      },
      { status: 400 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AddressInput;

    const address = await createCustomerAddress({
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
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("[POST /api/customer/addresses]", error);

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
          error instanceof Error ? error.message : "Failed to create address.",
      },
      { status: 400 },
    );
  }
}

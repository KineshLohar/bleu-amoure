"use server";

import { cookies } from "next/headers";

import { MARKET_COOKIE_NAME } from "@/features/markets/market-cookie.server";
import {
  SUPPORTED_MARKETS,
} from "@/features/markets/supported-markets";
import type {
  SupportedCountryCode,
} from "@/features/markets/market.types";

export async function setMarket(
  countryCode: SupportedCountryCode,
) {
  if (!(countryCode in SUPPORTED_MARKETS)) {
    throw new Error("Unsupported market");
  }

  const cookieStore = await cookies();

  cookieStore.set({
    name: MARKET_COOKIE_NAME,
    value: countryCode,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  MARKET_OPTIONS,
} from "@/features/markets/supported-markets";

import type {
  SupportedCountryCode,
} from "@/features/markets/market.types";

import { setMarket } from "../market.action";

type MarketSelectorProps = {
  activeCountryCode: SupportedCountryCode;
};

export function MarketSelector({
  activeCountryCode,
}: MarketSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isPending, startTransition] =
    useTransition();

  const [selectedCountry, setSelectedCountry] =
    useState<SupportedCountryCode>(
      activeCountryCode,
    );

  function changeMarket(
    countryCode: SupportedCountryCode,
  ) {
    if (
      countryCode === activeCountryCode
    ) {
      return;
    }

    const market =
      MARKET_OPTIONS.find(
        (item) =>
          item.countryCode ===
          countryCode,
      );

    if (!market) {
      return;
    }

    setSelectedCountry(countryCode);

    startTransition(async () => {
      try {
        await setMarket(countryCode);

        const segments =
          pathname.split("/");

        if (segments[1]) {
          segments[1] =
            market.locale.toLowerCase();
        } else {
          segments.unshift(
            market.locale.toLowerCase(),
          );
        }

        router.replace(
          segments.join("/"),
        );

        router.refresh();
      } catch (error) {
        console.error(
          "Failed to change market",
          error,
        );

        setSelectedCountry(
          activeCountryCode,
        );
      }
    });
  }

  return (
    <select
      value={selectedCountry}
      disabled={isPending}
      aria-label="Select country"
      onChange={(event) =>
        changeMarket(
          event.target
            .value as SupportedCountryCode,
        )
      }
      className="rounded-md border border-pearl bg-transparent px-2 py-1 text-xs text-ink-soft outline-none transition-colors hover:border-gold-500/50 focus:border-gold-500"
    >
      {MARKET_OPTIONS.map((market) => (
        <option
          key={market.countryCode}
          value={market.countryCode}
        >
          {market.label}
        </option>
      ))}
    </select>
  );
}
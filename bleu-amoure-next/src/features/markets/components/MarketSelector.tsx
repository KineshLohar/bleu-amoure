'use client';

import {useState, useTransition} from 'react';

import {
  MARKET_OPTIONS,
} from '@/features/markets/supported-markets';
import type {
  SupportedCountryCode,
} from '@/features/markets/market.types';
import { setMarket } from '../market.action';

type MarketSelectorProps = {
  activeCountryCode: SupportedCountryCode;
};

export function MarketSelector({
  activeCountryCode,
}: MarketSelectorProps) {
  const [isPending, startTransition] = useTransition();
  const [selectedCountry, setSelectedCountry] =
    useState<SupportedCountryCode>(activeCountryCode);

    function changeMarket(countryCode: SupportedCountryCode) { 
      setSelectedCountry(countryCode); 
      startTransition(async () => { 
        try {
          await setMarket(countryCode);
          window.location.reload(); // Or router.refresh() from next/navigation
        } catch (error) {
          console.error("Failed to change market", error);
          setSelectedCountry(activeCountryCode); // Revert on failure
        }
      }); 
    } 

  return (
    <select
      value={selectedCountry}
      disabled={isPending}
      aria-label="Select country"
      onChange={(event) =>
        changeMarket(event.target.value as SupportedCountryCode)
      }
      className="rounded-md border border-pearl bg-transparent px-2 py-1 text-xs text-ink-soft outline-none transition-colors hover:border-gold-500/50 focus:border-gold-500"
    >
      {MARKET_OPTIONS.map((market) => (
        <option key={market.countryCode} value={market.countryCode}>
          {market.label}
        </option>
      ))}
    </select>
  );
}
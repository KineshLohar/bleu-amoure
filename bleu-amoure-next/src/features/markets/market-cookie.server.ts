import 'server-only';

import {cookies} from 'next/headers';

import type {Market} from '@/features/markets/market.types';
import {
  DEFAULT_MARKET,
  SUPPORTED_MARKETS,
} from '@/features/markets/supported-markets';

export const MARKET_COOKIE_NAME = 'bleu-market';

export async function getMarket(): Promise<Market> {
  const cookieStore = await cookies();
  const countryCode = cookieStore.get(MARKET_COOKIE_NAME)?.value;

  if (!countryCode || !(countryCode in SUPPORTED_MARKETS)) {
    return DEFAULT_MARKET;
  }

  return SUPPORTED_MARKETS[
    countryCode as keyof typeof SUPPORTED_MARKETS
  ];
}
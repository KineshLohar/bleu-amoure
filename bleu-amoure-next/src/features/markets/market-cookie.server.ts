import 'server-only';

import {cookies, headers} from 'next/headers';

import type {
  Market,
  SupportedCountryCode,
} from './market.types';

import {
  DEFAULT_MARKET,
  SUPPORTED_MARKETS,
} from './supported-markets';

export const MARKET_COOKIE_NAME =
  'bleu-market';

function getMarketFromLocale(
  locale: string | null,
): Market | null {
  if (!locale) {
    return null;
  }

  return (
    Object.values(SUPPORTED_MARKETS).find(
      (market) =>
        market.locale.toLowerCase() ===
        locale.toLowerCase(),
    ) ?? null
  );
}

export async function getMarket(): Promise<Market> {
  /*
   * URL locale is the source of truth.
   */
  const requestHeaders =
    await headers();

  const locale =
    requestHeaders.get(
      'x-bleu-locale',
    );

  const urlMarket =
    getMarketFromLocale(locale);

  if (urlMarket) {
    return urlMarket;
  }

  /*
   * Fallback to persisted market.
   */
  const cookieStore =
    await cookies();

  const countryCode =
    cookieStore.get(
      MARKET_COOKIE_NAME,
    )?.value;

  if (
    countryCode &&
    countryCode in SUPPORTED_MARKETS
  ) {
    return SUPPORTED_MARKETS[
      countryCode as SupportedCountryCode
    ];
  }

  return DEFAULT_MARKET;
}
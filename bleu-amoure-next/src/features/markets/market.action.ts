import 'server-only';

import { headers, cookies } from 'next/headers';

import {
  DEFAULT_MARKET,
  SUPPORTED_MARKETS,
} from './supported-markets';

import type {
  Market,
  SupportedCountryCode,
} from './market.types';

const MARKET_COOKIE_NAME =
  'bleu-market';

function findMarketByLocale(
  locale: string | null,
): Market | null {
  if (!locale) {
    return null;
  }

  const normalized =
    locale.toLowerCase();

  return (
    Object.values(
      SUPPORTED_MARKETS,
    ).find(
      (market) =>
        market.locale.toLowerCase() ===
        normalized,
    ) ?? null
  );
}

function findMarketByCountry(
  countryCode: string | null,
): Market | null {
  if (!countryCode) {
    return null;
  }

  return (
    SUPPORTED_MARKETS[
      countryCode.toUpperCase() as SupportedCountryCode
    ] ?? null
  );
}

/**
 * Returns the current market.
 *
 * Priority:
 *
 * 1. Locale from URL/request
 * 2. Saved market cookie
 * 3. Default market
 */
export async function getMarket(): Promise<Market> {
  /*
   * Middleware puts the resolved URL
   * locale into this request header.
   */
  const requestHeaders =
    await headers();

  const locale =
    requestHeaders.get(
      'x-bleu-locale',
    );

  const urlMarket =
    findMarketByLocale(locale);

  if (urlMarket) {
    return urlMarket;
  }

  /*
   * No valid locale in the current
   * request, so use saved preference.
   */
  const cookieStore =
    await cookies();

  const savedCountry =
    cookieStore.get(
      MARKET_COOKIE_NAME,
    )?.value ?? null;

  const cookieMarket =
    findMarketByCountry(
      savedCountry,
    );

  if (cookieMarket) {
    return cookieMarket;
  }

  return DEFAULT_MARKET;
}

/**
 * Changes the user's market.
 *
 * Persists the country preference.
 * The caller is responsible for navigating
 * to the new market's locale.
 */
export async function setMarket(
  countryCode: SupportedCountryCode,
) {
  const market =
    SUPPORTED_MARKETS[
      countryCode
    ];

  if (!market) {
    throw new Error(
      'Unsupported market',
    );
  }

  const cookieStore =
    await cookies();

  cookieStore.set({
    name: MARKET_COOKIE_NAME,
    value: countryCode,
    httpOnly: true,
    sameSite: 'lax',
    secure:
      process.env.NODE_ENV ===
      'production',
    path: '/',
    maxAge:
      60 * 60 * 24 * 365,
  });

  return market;
}
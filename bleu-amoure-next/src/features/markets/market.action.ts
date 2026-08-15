import 'server-only';

import { cookies } from 'next/headers';

import {
  SUPPORTED_MARKETS
} from './supported-markets';

import type {
  SupportedCountryCode
} from './market.types';

const MARKET_COOKIE_NAME =
  'bleu-market';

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
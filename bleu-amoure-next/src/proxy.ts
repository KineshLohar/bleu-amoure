import {
  NextRequest,
  NextResponse,
} from 'next/server';

import {
  DEFAULT_MARKET,
  SUPPORTED_MARKETS,
} from '@/features/markets/supported-markets';

function getMarketFromLocale(
  locale: string,
) {
  return Object.values(
    SUPPORTED_MARKETS,
  ).find(
    (market) =>
      market.locale.toLowerCase() ===
      locale.toLowerCase(),
  );
}

export function proxy(
  request: NextRequest,
) {
  const pathname =
    request.nextUrl.pathname;

  const segments =
    pathname.split('/');

  const locale =
    segments[1];

  /*
   * Supported locale.
   */
  if (
    locale &&
    getMarketFromLocale(locale)
  ) {
    const market =
      getMarketFromLocale(locale)!;

    const response =
      NextResponse.next();

    response.headers.set(
      'x-bleu-locale',
      market.locale.toLowerCase(),
    );

    return response;
  }

  /*
   * No locale OR unsupported locale.
   *
   * Use saved cookie if valid.
   * Otherwise use default.
   */
  const savedCountry =
    request.cookies.get(
      'bleu-market',
    )?.value;

  const savedMarket =
    savedCountry
      ? Object.values(
          SUPPORTED_MARKETS,
        ).find(
          (market) =>
            market.countryCode ===
            savedCountry,
        )
      : null;

  const market =
    savedMarket ??
    DEFAULT_MARKET;

  /*
   * Remove unsupported/old first
   * segment when it looks like a locale.
   */
  const looksLikeLocale =
    /^[a-z]{2}-[a-z]{2}$/i.test(
      locale ?? '',
    );

  const remainingPath =
    looksLikeLocale
      ? `/${segments.slice(2).join('/')}`
      : pathname;

  const cleanPath =
    remainingPath === '/'
      ? ''
      : remainingPath;

  const url =
    request.nextUrl.clone();

  url.pathname =
    `/${market.locale.toLowerCase()}${cleanPath}`;

  return NextResponse.redirect(
    url,
  );
}

export const config = {
  matcher: [
    '/((?!api|_next|studio|favicon.ico|.*\\..*).*)',
  ],
};
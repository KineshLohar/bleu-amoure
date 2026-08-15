import type {
  MarketOption,
} from './market.types';

export const DEFAULT_MARKET: MarketOption = {
  countryCode: 'IN',
  languageCode: 'EN',
  label: 'India',
  locale: 'en-IN',
};

export const MARKET_OPTIONS: MarketOption[] = [
  {
    countryCode: 'IN',
    languageCode: 'EN',
    label: 'India',
    locale: 'en-IN',
  },
  {
    countryCode: 'US',
    languageCode: 'EN',
    label: 'United States',
    locale: 'en-US',
  },
  {
    countryCode: 'GB',
    languageCode: 'EN',
    label: 'United Kingdom',
    locale: 'en-GB',
  },
  {
    countryCode: 'AE',
    languageCode: 'EN',
    label: 'United Arab Emirates',
    locale: 'en-AE',
  },
  {
    countryCode: 'DE',
    languageCode: 'EN',
    label: 'Germany',
    locale: 'en-DE',
  },
  {
    countryCode: 'FR',
    languageCode: 'EN',
    label: 'France',
    locale: 'en-FR',
  },
  {
    countryCode: 'NL',
    languageCode: 'EN',
    label: 'Netherlands',
    locale: 'en-NL',
  },
];

export const SUPPORTED_MARKETS =
  Object.fromEntries(
    MARKET_OPTIONS.map((market) => [
      market.countryCode,
      market,
    ]),
  ) as Record<
    MarketOption['countryCode'],
    MarketOption
  >;
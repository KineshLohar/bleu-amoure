import type {
    MarketOption,
    SupportedCountryCode,
  } from '@/features/markets/market.types';
  
  export const DEFAULT_MARKET: MarketOption = {
    countryCode: 'IN',
    languageCode: 'EN',
    label: 'India',
    locale: 'en-IN',
  };
  
  export const SUPPORTED_MARKETS: Record<SupportedCountryCode, MarketOption> = {
    IN: {
      countryCode: 'IN',
      languageCode: 'EN',
      label: 'India',
      locale: 'en-IN',
    },
    US: {
      countryCode: 'US',
      languageCode: 'EN',
      label: 'United States',
      locale: 'en-US',
    },
    GB: {
      countryCode: 'GB',
      languageCode: 'EN',
      label: 'United Kingdom',
      locale: 'en-GB',
    },
    AE: {
      countryCode: 'AE',
      languageCode: 'EN',
      label: 'United Arab Emirates',
      locale: 'en-AE',
    },
    DE: {
      countryCode: 'DE',
      languageCode: 'EN',
      label: 'Germany',
      locale: 'en-DE',
    },
    FR: {
      countryCode: 'FR',
      languageCode: 'EN',
      label: 'France',
      locale: 'en-FR',
    },
    NL: {
      countryCode: 'NL',
      languageCode: 'EN',
      label: 'Netherlands',
      locale: 'en-NL',
    },
  };
  
  export const MARKET_OPTIONS = Object.values(SUPPORTED_MARKETS);
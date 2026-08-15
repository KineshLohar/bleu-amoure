export const supportedCountryCodes = [
    'IN',
    'US',
    'GB',
    'AE',
    'DE',
    'FR',
    'NL',
  ] as const;
  
  export type SupportedCountryCode = (typeof supportedCountryCodes)[number];
  
  export type Market = {
    countryCode: SupportedCountryCode;
    languageCode: 'EN';
  };
  
  export type MarketOption = Market & {
    label: string;
    locale: string;
  };
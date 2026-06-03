import type {
    CountryCode,
    LanguageCode,
  } from '@shopify/hydrogen/storefront-api-types';
  
  export interface MarketContext {
    country: CountryCode;
    language: LanguageCode;
  }
  
  const SUPPORTED_COUNTRIES = new Set<CountryCode>([
    'IN',
    'US',
    'GB',
    'AE',
    'CA',
    'AU',
    'SG',
  ]);
  
  const DEFAULT_COUNTRY: CountryCode = 'IN';
  const DEFAULT_LANGUAGE: LanguageCode = 'EN';

  type EnvVariables = Env & {
    PUBLIC_STORE_COUNTRY_CODE?: string;
  }
  
  export async function resolveMarket(
    request: Request,
    env: EnvVariables,
  ): Promise<MarketContext> {
    const headerCountry =
      request.headers
        .get('cf-ipcountry')
        ?.toUpperCase();
  
    const envCountry =
      env.PUBLIC_STORE_COUNTRY_CODE
        ?.toUpperCase();
  
    const resolvedCountry =
      headerCountry &&
      SUPPORTED_COUNTRIES.has(
        headerCountry as CountryCode,
      )
        ? (headerCountry as CountryCode)
        : envCountry &&
            SUPPORTED_COUNTRIES.has(
              envCountry as CountryCode,
            )
          ? (envCountry as CountryCode)
          : DEFAULT_COUNTRY;
  
    return {
      country: resolvedCountry,
      language: DEFAULT_LANGUAGE,
    };
  }
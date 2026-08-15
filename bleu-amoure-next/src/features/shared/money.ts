
import type {
  SupportedCountryCode,
} from '@/features/markets/market.types';
import {SUPPORTED_MARKETS} from '@/features/markets/supported-markets';
import { Money } from './money.types';

export function formatMoney(
  money: Money,
  countryCode: SupportedCountryCode,
) {
  const locale = SUPPORTED_MARKETS[countryCode].locale;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currencyCode,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 2,
  }).format(Number(money.amount));
}

export function hasDiscount(
  price: Money,
  compareAtPrice: Money | null,
) {
  if (!compareAtPrice) return false;

  return Number(compareAtPrice.amount) > Number(price.amount);
}
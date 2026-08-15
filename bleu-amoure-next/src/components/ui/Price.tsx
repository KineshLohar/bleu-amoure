import {getMarket} from '@/features/markets/market-cookie.server';
import type {Money} from '@/features/shared/money.types';
import {formatMoney, hasDiscount} from '@/features/shared/money';
import {cn} from '@/lib/utils';

type PriceProps = {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
};

export async function Price({
  price,
  compareAtPrice = null,
  className,
}: PriceProps) {
  const market = await getMarket();
  const discounted = hasDiscount(price, compareAtPrice);

  return (
    <div className={cn('flex items-baseline gap-2.5', className)}>
      <span className="font-sans text-[0.9375rem] font-medium text-navy-900">
        {formatMoney(price, market.countryCode)}
      </span>

      {discounted && compareAtPrice ? (
        <span className="font-sans text-[0.8125rem] text-ink-muted line-through">
          {formatMoney(compareAtPrice, market.countryCode)}
        </span>
      ) : null}
    </div>
  );
}
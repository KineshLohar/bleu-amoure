import type { Money } from "@/features/shared/money.types";
import type { SupportedCountryCode } from "@/features/markets/market.types";
import { formatMoney, hasDiscount } from "@/features/shared/money";

type PriceProps = {
  price: Money;
  compareAtPrice?: Money | null;
  countryCode: SupportedCountryCode;
  className?: string;
};

export function Price({
  price,
  compareAtPrice = null,
  countryCode,
  className,
}: PriceProps) {
  const discounted = hasDiscount(price, compareAtPrice);

  return (
    <div className={className}>
      <span className="font-sans text-sm text-navy-900">
        {formatMoney(price, countryCode)}
      </span>

      {discounted && compareAtPrice ? (
        <span className="ml-2 font-sans text-sm text-ink-muted line-through">
          {formatMoney(compareAtPrice, countryCode)}
        </span>
      ) : null}
    </div>
  );
}

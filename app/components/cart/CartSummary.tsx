// app/components/cart/CartSummary.tsx

import {
    CartForm,
    Money
} from '@shopify/hydrogen';
import { Link } from 'react-router';

import type {
    CartApiQueryFragment,
} from 'storefrontapi.generated';
import { useAside } from '../Aside';

interface Props {
    cart: CartApiQueryFragment | null;

    layout:
    | 'page'
    | 'aside';
}

export function CartSummary({
    cart,
    layout,
}: Props) {
    const { close } = useAside();
    if (!cart) {
        return null;
    }

    return (
        <div
            className={
                layout ===
                    'aside'
                    ? 'p-6 rounded-3xl bg-white border border-pearl bottom-0'
                    : 'p-8 rounded-3xl bg-white border border-pearl sticky top-28'
            }
        >
            <h3 className="font-serif text-navy-900 text-2xl font-light mb-8">
                Order Summary
            </h3>

            {/* subtotal */}
            <div className="flex items-center justify-between mb-4">
                <span className="text-ink-soft">
                    Subtotal
                </span>

                {cart.cost?.subtotalAmount ? (
                    <Money
                        data={
                            cart.cost
                                .subtotalAmount
                        }
                    />
                ) : (
                    <span>—</span>
                )}
            </div>

            {/* tax */}
            {cart.cost
                ?.totalTaxAmount && (
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-ink-soft">
                            Taxes
                        </span>

                        {cart.cost?.totalTaxAmount ? (
                            <Money
                                data={
                                    cart.cost
                                        .totalTaxAmount
                                }
                            />
                        ) : (
                            <span>—</span>
                        )}
                    </div>
                )}

            {/* total */}
            <div className="flex items-center justify-between pt-5 border-t border-pearl mb-8">
                <span className="font-medium text-navy-900">
                    Total
                </span>

                {cart.cost?.totalAmount ? (
                    <Money
                        data={
                            cart.cost
                                .totalAmount
                        }
                    />
                ) : (
                    <span>—</span>
                )}
            </div>

            {/* checkout */}
            <Link 
            to={layout === "aside" ? '/cart' : cart.checkoutUrl}
            onClick={close}
            className="block w-full text-center py-4 rounded-2xl bg-navy-900 hover:bg-navy-800 text-ivory font-medium transition-all"
            >
                Proceed to Checkout
            </Link>
       

            {/* discount */}
            <div className="mt-8">
                <CartForm
                    route="/cart"
                    action={
                        CartForm
                            .ACTIONS
                            .DiscountCodesUpdate
                    }
                    inputs={{
                        discountCodes:
                            cart.discountCodes
                                ?.filter(
                                    (
                                        d,
                                    ) =>
                                        d.applicable,
                                )
                                .map(
                                    (
                                        d,
                                    ) =>
                                        d.code,
                                ) ??
                            [],
                    }}
                >
                    <div className="flex gap-3 mt-4">
                        <input
                            type="text"
                            name="discountCode"
                            placeholder="Discount code"
                            className="flex-1 px-4 py-3 rounded-xl border border-pearl"
                        />

                        <button
                            type="submit"
                            className="px-5 py-3 rounded-xl border border-navy-900"
                        >
                            Apply
                        </button>
                    </div>
                </CartForm>
            </div>
        </div>
    );
}
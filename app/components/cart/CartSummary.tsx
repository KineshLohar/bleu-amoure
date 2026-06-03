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
import type { CheckoutValidationResult } from '~/lib/checkout/checkout.types';
import { CartValidationBanner } from './CartValidationBanner';
import { useFetcher } from 'react-router';
import { useEffect } from 'react';

interface Props {
    cart: CartApiQueryFragment | null;
    layout: 'page' | 'aside';
    validation?: CheckoutValidationResult | null;
}

export function CartSummary({
    cart,
    layout,
    validation
}: Props) {
    const { close } = useAside();

    const checkoutFetcher = useFetcher<{
        success: boolean;
        checkoutUrl?: string;
        validation?: any;
    }>();

    const checkoutDisabled =
        validation
            ? !validation.valid
            : false;

    useEffect(() => {

        if (
            checkoutFetcher
                .data?.success &&
            checkoutFetcher
                .data?.checkoutUrl
        ) {
            window.location.href =
                checkoutFetcher
                    .data
                    .checkoutUrl;
        }

    }, [
        checkoutFetcher.data,
    ]);

    function handleCheckout() {
        const formData = new FormData();

        formData.append(
            CartForm.INPUT_NAME,
            JSON.stringify({
                action:
                    'VALIDATE_CHECKOUT',
                inputs: {},
            }),
        );

        checkoutFetcher.submit(
            formData,
            {
                method: 'post',
                action: '/cart',
            },
        );
    }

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

            {validation &&
                !validation.valid && (
                    <CartValidationBanner
                        validation={
                            validation
                        }
                    />
                )}
            {layout === 'page' ? (
                checkoutDisabled ? (
                    <button
                        disabled
                        className=" block w-full text-center py-4 rounded-2xl bg-gray-300 text-gray-500 cursor-not-allowed"
                    >
                        Resolve Cart Issues
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={
                            handleCheckout
                        }
                        disabled={checkoutFetcher.state !== 'idle'}
                        className=" block w-full py-4 rounded-2xl bg-navy-900 text-ivory "
                    >
                        {
                            checkoutFetcher.state !==
                                'idle'
                                ? 'Validating...'
                                : 'Proceed to Checkout'
                        }
                    </button>
                )
            ) : (
                <Link
                    to="/cart"
                    onClick={close}
                    className="block w-full text-center py-4 rounded-2xl bg-navy-900 hover:bg-navy-800 text-ivory"
                >
                    View Cart
                </Link>
            )}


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
import type {
    CartApiQueryFragment,
  } from 'storefrontapi.generated';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  import {
    fetchCheckoutVariants,
  } from './checkout.repository';
  
  import type {
    CheckoutIssue,
    CheckoutValidationResult,
  } from './checkout.types';
import { getLineAttribute } from '../cart/cart.helpers';
  
 
  
  export async function validateCheckout(
    context: RouteContext,
    cart: CartApiQueryFragment,
  ): Promise<CheckoutValidationResult> {
  
    const variantIds =
      cart.lines.nodes.map(
        (
          line,
        ) =>
          line.merchandise.id,
      );
  
    if (
      !variantIds.length
    ) {
      return {
        valid: true,
        issues: [],
      };
    }
  
    const response =
      await fetchCheckoutVariants(
        context,
        variantIds,
      );
  
    const variants =
      new Map(
        (
          response.nodes ??
          []
        )
          .filter(
            Boolean,
          )
          .map(
            (
              variant: any,
            ) => [
              variant.id,
              variant,
            ],
          ),
      );
  
    const issues:
      CheckoutIssue[] =
      [];
  
    for (const line of cart
      .lines.nodes) {
  
      const variant =
        variants.get(
          line.merchandise.id,
        );
  
      if (!variant) {
        continue;
      }
  
      const bundleId =
        getLineAttribute(
          line,
          '_bundle_id',
        );
  
      const bundleType =
      getLineAttribute(
          line,
          '_bundle_type',
        ) as
          | 'custom_gift'
          | 'curated_gift'
          | null;
  
      const role =
      getLineAttribute(
          line,
          '_bundle_role',
        ) as
          | 'item'
          | 'packaging'
          | null;
  
      if (
        !variant.availableForSale
      ) {
        issues.push({
          code:
            'UNAVAILABLE',
  
          lineId:
            line.id,
  
          variantId:
            variant.id,
  
          bundleId:
            bundleId ??
            undefined,
  
          bundleType:
            bundleType ??
            undefined,
  
          role:
            role ??
            undefined,
  
          message:
            'Item unavailable',
        });
  
        continue;
      }
  
      const availableQty =
        variant.quantityAvailable ??
        0;
  
      if (
        availableQty <= 0
      ) {
        issues.push({
          code:
            'OUT_OF_STOCK',
  
          lineId:
            line.id,
  
          variantId:
            variant.id,
  
          bundleId:
            bundleId ??
            undefined,
  
          bundleType:
            bundleType ??
            undefined,
  
          role:
            role ??
            undefined,
  
          message:
            'Out of stock',
        });
  
        continue;
      }
  
      if (
        line.quantity >
        availableQty
      ) {
        issues.push({
          code:
            'INSUFFICIENT_STOCK',
  
          lineId:
            line.id,
  
          variantId:
            variant.id,
  
          bundleId:
            bundleId ??
            undefined,
  
          bundleType:
            bundleType ??
            undefined,
  
          role:
            role ??
            undefined,
  
          message:
            `Only ${availableQty} available`,
        });
      }
    }
  
    return {
      valid:
        issues.length ===
        0,
  
      issues,
    };
  }
import type {
    CartLineNode,
  } from './cart.types';
  
  export function getBundleMaxQuantity(
    lines: CartLineNode[],
  ) {
  
    const quantities =
      lines.map(
        (
          line,
        ) => {
  
          const merchandise =
            line.merchandise;
  
          if (
            !merchandise
              .availableForSale
          ) {
            return 0;
          }
  
          if (
            merchandise
              .currentlyNotInStock
          ) {
            return 0;
          }
  
          if (
            merchandise
              .quantityAvailable ==
            null
          ) {
            return Infinity;
          }
  
          return Math.max(
            merchandise
              .quantityAvailable,
            0,
          );
        },
      );
  
    return Math.min(
      ...quantities,
    );
  }
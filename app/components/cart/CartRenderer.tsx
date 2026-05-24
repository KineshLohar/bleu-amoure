// app/components/cart/CartRenderer.tsx

import {
  classifyCartLines,
} from '~/lib/cart/cart.classifier';
  
    
  import {
  StandardCartLine,
} from './StandardCartLine';
  
  import {
  CuratedGiftLine,
} from './CuratedGiftLine';
  
  import type { CartApiQueryFragment } from 'storefrontapi.generated';
import {
  CustomGiftGroup,
} from './CustomGiftGroup';
  
  interface CartRendererProps {
    cart: CartApiQueryFragment | null;
    layout:
      'page' | 'aside';
  }
  
  export function CartRenderer({
    cart,
    layout,
  }: CartRendererProps) {
    const items =
      classifyCartLines(
        cart?.lines?.nodes ??
          [],
      );
  
    return (
      <div className="space-y-6">
        {items.map(
          (item) => {
            switch (
              item.type
            ) {
              case 'standard':
                return (
                  <StandardCartLine
                    key={
                      item
                        .line
                        .id
                    }
                    line={
                      item.line
                    }
                    layout={
                      layout
                    }
                  />
                );
  
              case 'curated':
                return (
                  <CuratedGiftLine
                    key={
                      item
                        .line
                        .id
                    }
                    item={
                      item
                    }
                    layout={
                      layout
                    }
                  />
                );
  
              case 'custom':
                return (
                  <CustomGiftGroup
                    key={
                      item.groupId
                    }
                    item={
                      item
                    }
                    layout={
                      layout
                    }
                  />
                );
  
              default:
                return null;
            }
          },
        )}
      </div>
    );
  }
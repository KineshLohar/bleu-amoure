// app/lib/cart/cart.classifier.ts

import {
    CART_ATTRIBUTE_KEYS,
  } from './cart.constants';
  
  import {
    getLineAttribute,
    isCuratedGiftLine,
    isCustomGiftLine,
  } from './cart.helpers';
  
  import type {
    CartLineNode,
    ClassifiedCartItem,
  } from './cart.types';
  
  export function classifyCartLines(
    lines: CartLineNode[],
  ): ClassifiedCartItem[] {
    const result: ClassifiedCartItem[] =
      [];
  
    const customGroups =
      new Map<
        string,
        {
          productLines: CartLineNode[];
          packagingLine: CartLineNode | null;
          recipient: string | null;
          sender: string | null;
          message: string | null;
          occasion: string | null;
        }
      >();
  
    for (const line of lines) {
      if (isCuratedGiftLine(line)) {
        result.push({
          type: 'curated',
          line,
          giftMetaobjectId:
            getLineAttribute(
              line,
              CART_ATTRIBUTE_KEYS.GIFT_METAOBJECT_ID,
            ) ?? '',
        });
  
        continue;
      }
  
      if (isCustomGiftLine(line)) {
        const groupId =
          getLineAttribute(
            line,
            CART_ATTRIBUTE_KEYS.GIFT_GROUP_ID,
          );
  
        if (!groupId) {
          continue;
        }
  
        if (!customGroups.has(groupId)) {
          customGroups.set(
            groupId,
            {
              productLines: [],
              packagingLine:
                null,
              recipient:
                getLineAttribute(
                  line,
                  CART_ATTRIBUTE_KEYS.GIFT_RECIPIENT,
                ),
              sender:
                getLineAttribute(
                  line,
                  CART_ATTRIBUTE_KEYS.GIFT_SENDER,
                ),
              message:
                getLineAttribute(
                  line,
                  CART_ATTRIBUTE_KEYS.GIFT_MESSAGE,
                ),
              occasion:
                getLineAttribute(
                  line,
                  CART_ATTRIBUTE_KEYS.GIFT_OCCASION,
                ),
            },
          );
        }
  
        const group =
          customGroups.get(
            groupId,
          )!;
  
        const title =
          line.merchandise.product
            .title
            .toLowerCase();
  
        if (
          title.includes(
            'packaging',
          )
        ) {
          group.packagingLine =
            line;
        } else {
          group.productLines.push(
            line,
          );
        }
  
        continue;
      }
  
      result.push({
        type: 'standard',
        line,
      });
    }
  
    for (const [
      groupId,
      group,
    ] of customGroups) {
      result.push({
        type: 'custom',
        groupId,
        ...group,
      });
    }
  
    return result;
  }
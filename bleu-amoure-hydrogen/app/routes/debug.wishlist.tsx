import type {
    Route,
  } from './+types/debug.wishlist';
  
  import {
    mergeCustomerWishlist,
  } from '~/lib/wishlist/wishlist.service.server';
  
  export async function loader({
    context,
  }: Route.LoaderArgs) {
  
    const merged =
      await mergeCustomerWishlist(
        context,
        'gid://shopify/Customer/8404744077497',
        [
          {
            type: 'variant',
            variantId:
              'gid://shopify/ProductVariant/47228426322105',
          },
        ],
      );
  
    return Response.json(
      merged,
    );
  }
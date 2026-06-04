import type {
    Route,
  } from './+types/api.wishlist.sync';
  
  import {
    requireCustomerAccessToken,
  } from '~/lib/auth/customer-session.server';
  
  import {
    fetchCustomerProfile,
  } from '~/lib/customer/customer.repository.server';
  
  import {
    mergeCustomerWishlist,
  } from '~/lib/wishlist/wishlist.service.server';
  
  import type {
    WishlistItem,
  } from '~/lib/wishlist/wishlist.types';
  
  export async function action({
    request,
    context,
  }: Route.ActionArgs) {
  
    const token =
      requireCustomerAccessToken(
        context,
      );
  
    const customer =
      await fetchCustomerProfile(
        context,
        token,
      );
  
    if (!customer) {
      return Response.json(
        {
          error:
            'Unauthorized',
        },
        {
          status: 401,
        },
      );
    }
  
    const body =
      await request.json();
  
    const localWishlist =
      (
        body?.items ??
        []
      ) as WishlistItem[];
  
    const merged =
      await mergeCustomerWishlist(
        context,
        customer.id,
        localWishlist,
      );
  
    return Response.json({
      items: merged,
    });
  }
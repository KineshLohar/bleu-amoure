import type {
    Route,
  } from './+types/api.wishlist.save';
  
  import {
    requireCustomerAccessToken,
  } from '~/lib/auth/customer-session.server';
  
  import {
    fetchCustomerProfile,
  } from '~/lib/customer/customer.repository.server';
  
  import {
    saveCustomerWishlist,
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
  
    const body =
      await request.json();
  
    const items =
      (
        body?.items ??
        []
      ) as WishlistItem[];
  
    await saveCustomerWishlist(
      context,
      customer.id,
      items,
    );
  
    return Response.json({
      success: true,
    });
  }
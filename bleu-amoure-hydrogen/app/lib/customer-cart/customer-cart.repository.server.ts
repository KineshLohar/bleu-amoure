import {
    getCustomerCartMetafield,
    saveCustomerCartMetafield,
    clearCustomerCartMetafield,
  } from './customer-cart.admin.server';
  
  import type {
    CustomerCartReference,
  } from './customer-cart.types';
  
  import type {
    RouteContext,
  } from '~/lib/types/route-context';
  
  export async function getCustomerCartReference(
    context: RouteContext,
    customerId: string,
  ): Promise<CustomerCartReference> {
    const result =
      await getCustomerCartMetafield(
        context,
        customerId,
      );
  
    return {
      customerId,
      cartId:
        result.customer?.metafield?.value ??
        null,
    };
  }
  
  export async function saveCustomerCartReference(
    context: RouteContext,
    customerId: string,
    cartId: string,
  ) {
    return saveCustomerCartMetafield(
      context,
      customerId,
      cartId,
    );
  }
  
  export async function clearCustomerCartReference(
    context: RouteContext,
    customerId: string,
  ) {
    return clearCustomerCartMetafield(
      context,
      customerId,
    );
  }
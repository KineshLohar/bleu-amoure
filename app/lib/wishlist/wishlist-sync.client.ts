import type {
    WishlistItem,
  } from './wishlist.types';
  
  export async function syncWishlist(
    items: WishlistItem[],
  ) {
    const response =
      await fetch(
        '/api/wishlist/sync',
        {
          method: 'POST',
  
          headers: {
            'Content-Type':
              'application/json',
          },
  
          body: JSON.stringify({
            items,
          }),
        },
      );
  
    if (!response.ok) {
      throw new Error(
        'Wishlist sync failed',
      );
    }
  
    return response.json() as Promise<{
      items: WishlistItem[];
    }>;
  }

  export async function saveWishlist(
    items: WishlistItem[],
  ) {
    const response =
      await fetch(
        '/api/wishlist/save',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            items,
          }),
        },
      );
  
    if (!response.ok) {
      throw new Error(
        'Wishlist save failed',
      );
    }
  
    return response.json();
  }
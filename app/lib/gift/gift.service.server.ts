
  
  import {
    fetchGiftBoxes,
  } from './gift.repository';
  
  import {
    mapGiftBoxes,
  } from './gift.mapper';
import type { RouteContext } from '../types/route-context';
  
  export async function getGiftBoxes(
    context: RouteContext,
  ) {
    const result =
      await fetchGiftBoxes(
        context,
      );
  
    return mapGiftBoxes(
      result,
    );
  }
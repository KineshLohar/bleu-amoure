
  
  import {
    fetchGiftBoxById,
    fetchGiftBoxes,
  } from './gift.repository';
  
  import {
    mapGiftBox,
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

  export async function getGiftBoxById(
    context: RouteContext,
    id: string,
  ) {
    const result =
      await fetchGiftBoxById(
        context,
        id,
      );
  
    if (!result.metaobject) {
      return null;
    }
  
    return mapGiftBox(
      result.metaobject,
    );
  }
import type {ImageModel} from '@/features/shared/image.types';
import type {Money} from '@/features/shared/money.types';

export type ProductCardModel = {
  id: string;
  handle: string;
  title: string;
  availableForSale: boolean;
  image: ImageModel | null;
  price: Money;
  compareAtPrice: Money | null;
};
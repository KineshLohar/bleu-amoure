export type ProductCardModel = {
  id: string;
  handle: string;
  title: string;
  availableForSale: boolean;

  image: {
    url: string;
    altText: string | null;
    width: number | null;
    height: number | null;
  } | null;

  price: {
    amount: string;
    currencyCode: string;
  };

  compareAtPrice: {
    amount: string;
    currencyCode: string;
  } | null;
};

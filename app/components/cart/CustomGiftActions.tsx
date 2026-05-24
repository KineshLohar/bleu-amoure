import {CartForm} from '@shopify/hydrogen';

interface Props {
  lineIds: string[];
}

export function CustomGiftActions({
  lineIds,
}: Props) {
  return (
    <CartForm
      route="/cart"
      action={
        CartForm.ACTIONS
          .LinesRemove
      }
      inputs={{
        lineIds,
      }}
    >
      <button
        type="submit"
        className="text-red-500 text-sm mt-5"
      >
        Remove Gift Box
      </button>
    </CartForm>
  );
}
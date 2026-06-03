import {
  useEffect,
  useState,
} from 'react';

import {
  useFetcher,
} from 'react-router';

import {
  CartForm,
} from '@shopify/hydrogen';

import {
  useCart,
} from './CartContext';

interface Props {
  lineId: string;
  quantity: number;
}

export function CartLineActions({
  lineId,
  quantity,
}: Props) {
  const fetcher = useFetcher();
  const {setCart} = useCart();

  const [localQuantity, setLocalQuantity] =
    useState(quantity);

  useEffect(() => {
    setLocalQuantity(quantity);
  }, [quantity]);

  useEffect(() => {
    if (fetcher.data?.cart) {
      setCart(fetcher.data.cart);
      // console.log("FETCHER CART", fetcher.data);
      
    }
  }, [fetcher.data, setCart]);

  function updateQuantity(
    nextQuantity: number,
  ) {
    setLocalQuantity(nextQuantity);

    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          CartForm.ACTIONS
            .LinesUpdate,
        inputs: {
          lines: [
            {
              id: lineId,
              quantity:
                nextQuantity,
            },
          ],
        },
      }),
    );

    fetcher.submit(formData, {
      method: 'post',
      action: '/cart',
    });
  }

  function removeLine() {
    const formData =
      new FormData();

    formData.append(
      CartForm.INPUT_NAME,
      JSON.stringify({
        action:
          CartForm.ACTIONS
            .LinesRemove,
        inputs: {
          lineIds: [lineId],
        },
      }),
    );

    fetcher.submit(formData, {
      method: 'post',
      action: '/cart',
    });
  }

  const isLoading =
    fetcher.state !== 'idle';

  return (
    <div className="flex items-center gap-3 mt-4">
      {/* decrease */}
      <button
        type="button"
        disabled={
          localQuantity <= 1 ||
          isLoading
        }
        onClick={() =>
          updateQuantity(
            localQuantity - 1,
          )
        }
        className="w-9 h-9 rounded-xl border border-pearl disabled:opacity-50"
      >
        −
      </button>

      <span className="min-w-[24px] text-center">
        {localQuantity}
      </span>

      {/* increase */}
      <button
        type="button"
        disabled={isLoading}
        onClick={() =>
          updateQuantity(
            localQuantity + 1,
          )
        }
        className="w-9 h-9 rounded-xl border border-pearl disabled:opacity-50"
      >
        +
      </button>

      {/* remove */}
      <button
        type="button"
        disabled={isLoading}
        onClick={removeLine}
        className="text-sm text-red-500 ml-3 disabled:opacity-50"
      >
        Remove
      </button>
    </div>
  );
}

// import {CartForm} from '@shopify/hydrogen';

// interface Props {
//   lineId: string;
//   quantity: number;
// }

// export function CartLineActions({
//   lineId,
//   quantity,
// }: Props) {
  
//   return (
//     <div className="flex items-center gap-3 mt-4">
//       {/* decrease */}
//       <CartForm
//         route="/cart"
//         action={
//           CartForm.ACTIONS
//             .LinesUpdate
//         }
//         inputs={{
//           lines: [
//             {
//               id: lineId,
//               quantity:
//                 quantity - 1,
//             },
//           ],
//         }}
//       >
//         <button
//           type="submit"
//           disabled={
//             quantity <= 1
//           }
//           className="w-9 h-9 rounded-xl border border-pearl"
//         >
//           −
//         </button>
//       </CartForm>

//       <span className="min-w-[24px] text-center">
//         {quantity}
//       </span>

//       {/* increase */}
//       <CartForm
//         route="/cart"
//         action={
//           CartForm.ACTIONS
//             .LinesUpdate
//         }
//         inputs={{
//           lines: [
//             {
//               id: lineId,
//               quantity:
//                 quantity + 1,
//             },
//           ],
//         }}
//       >
//         <button
//           type="submit"
//           className="w-9 h-9 rounded-xl border border-pearl"
//         >
//           +
//         </button>
//       </CartForm>

//       {/* remove */}
//       <CartForm
//         route="/cart"
//         action={
//           CartForm.ACTIONS
//             .LinesRemove
//         }
//         inputs={{
//           lineIds: [lineId],
//         }}
//       >
//         <button
//           type="submit"
//           className="text-sm text-red-500 ml-3"
//         >
//           Remove
//         </button>
//       </CartForm>
//     </div>
//   );
// }
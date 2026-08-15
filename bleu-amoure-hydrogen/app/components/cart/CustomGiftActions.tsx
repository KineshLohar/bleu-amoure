import {Form} from 'react-router';
import { CART_ACTIONS } from '~/lib/cart/cart.actions';


interface Props {
  lineIds: string[];
}
export function CustomGiftActions({lineIds}: Props) {
  return (
    <Form method="post" action="/cart">
      <input type="hidden" name="action" value={CART_ACTIONS.REMOVE_LINES} />

      <input
        type="hidden"
        name="inputs"
        value={JSON.stringify({
          lineIds,
        })}
      />

      <button type="submit" className="text-red-500 text-sm mt-5">
        Remove Gift Box
      </button>
    </Form>
  );
}

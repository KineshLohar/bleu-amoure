import {useFetcher} from 'react-router';

interface Props {
  lineIds: string[];
}

export function RemoveCustomGiftButton({
  lineIds,
}: Props) {
  const fetcher =
    useFetcher();

  return (
    <button
      onClick={() =>
        fetcher.submit(
          {
            lineIds:
              JSON.stringify(
                lineIds,
              ),
          },
          {
            method: 'post',
            action:
              '/api/cart/remove-lines',
          },
        )
      }
      className="text-sm text-red-500 mt-5"
    >
      Remove Gift Box
    </button>
  );
}
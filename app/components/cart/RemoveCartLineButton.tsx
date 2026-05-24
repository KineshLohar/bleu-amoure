import {useFetcher} from 'react-router';

interface Props {
  lineId: string;
}

export function RemoveCartLineButton({
  lineId,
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
                [lineId],
              ),
          },
          {
            method: 'post',
            action:
              '/api/cart/remove-lines',
          },
        )
      }
      className="text-sm text-red-500"
    >
      Remove
    </button>
  );
}

export async function action({
  request,
  context,
}: any) {
  const formData =
    await request.formData();

  const lineId =
    String(
      formData.get(
        'lineId',
      ) ?? '',
    );

  const quantity =
    Number(
      formData.get(
        'quantity',
      ) ?? 1,
    );

  if (!lineId) {
    throw new Error(
      'Missing line id',
    );
  }

  const result =
    await context.cart.updateLines(
      [
        {
          id: lineId,
          quantity,
        },
      ],
    );

  return Response.json(result);
}
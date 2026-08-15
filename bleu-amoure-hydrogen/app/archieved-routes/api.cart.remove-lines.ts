
export async function action({
  request,
  context,
}: any) {
  const formData =
    await request.formData();

  const parsed =
    JSON.parse(
      String(
        formData.get(
          'lineIds',
        ) ?? '[]',
      ),
    );

  const lineIds =
    Array.isArray(
      parsed,
    )
      ? parsed.filter(
          (
            id,
          ): id is string =>
            typeof id ===
            'string',
        )
      : [];

  const result =
    await context.cart.removeLines(
      lineIds,
    );

  return Response.json(result);
}
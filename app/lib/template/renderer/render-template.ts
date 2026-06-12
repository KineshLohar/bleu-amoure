export function renderTemplate(
    html: string,
    data: Record<
      string,
      unknown
    >,
  ): string {
    return html.replace(
      /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g,
      (_, path) => {
        const value =
          path
            .split('.')
            .reduce(
              (
                current,
                key,
              ) =>
                (
                  current as Record<
                    string,
                    unknown
                  >
                )?.[
                  key
                ],
              data,
            );
  
        if (
          value === null ||
          value === undefined
        ) {
          return '';
        }
  
        return String(
          value,
        );
      },
    );
  }
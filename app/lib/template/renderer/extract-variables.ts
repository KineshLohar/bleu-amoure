export function extractVariables(
    html: string,
  ): string[] {
    const regex =
      /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g;
  
    const variables =
      new Set<string>();
  
    let match:
      | RegExpExecArray
      | null;
  
    while (
      (
        match =
          regex.exec(
            html,
          )
      ) !== null
    ) {
      variables.add(
        match[1],
      );
    }
  
    return [
      ...variables,
    ].sort();
  }
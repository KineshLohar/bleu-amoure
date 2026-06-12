interface Props {
    variables: string[];
  }
  
  export function TemplateVariablesTab({
    variables,
  }: Props) {
    return (
      <div className="mx-auto max-w-5xl p-6">
  
        <h2 className="mb-6 text-lg font-semibold">
          Detected Variables
        </h2>
  
        <div className="grid grid-cols-2 gap-4">
  
          {variables.map(
            (variable) => (
              <div
                key={variable}
                className="rounded-lg border p-4"
              >
                <code>
                  {'{{'}
                  {variable}
                  {'}}'}
                </code>
              </div>
            ),
          )}
  
        </div>
  
      </div>
    );
  }
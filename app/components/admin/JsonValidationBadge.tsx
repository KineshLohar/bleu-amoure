interface Props {
    error: string | null;
  }
  
  export function JsonValidationBadge({
    error,
  }: Props) {
    if (!error) {
      return (
        <div className="rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-2 text-sm text-green-600">
          ✓ Valid JSON
        </div>
      );
    }
  
    return (
      <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-600">
        ✗ {error}
      </div>
    );
  }
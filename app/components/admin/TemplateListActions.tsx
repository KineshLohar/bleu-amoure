interface Props {
    templateId: string;
  
    onDuplicate: (
      templateId: string,
    ) => void;
  
    onDelete: (
      templateId: string,
    ) => void;
  }
  
  export function TemplateListActions({
    templateId,
    onDuplicate,
    onDelete,
  }: Props) {
    return (
      <div className="flex items-center gap-2">
  
        <button
          type="button"
          onClick={() =>
            onDuplicate(
              templateId,
            )
          }
          className="text-sm"
        >
          Duplicate
        </button>
  
        <button
          type="button"
          onClick={() =>
            onDelete(
              templateId,
            )
          }
          className="text-sm text-red-600"
        >
          Delete
        </button>
  
      </div>
    );
  }
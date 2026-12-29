import { Eye, Pencil, Trash2 } from "lucide-react";

type Props = {
  itemLabel?: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

const btn = "flex h-10 w-10 items-center justify-center rounded-lg text-muted transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

export function RowActions({ itemLabel, onView, onEdit, onDelete }: Props) {
  const suffix = itemLabel ? ` ${itemLabel}` : "";
  return (
    <div className="flex items-center justify-end gap-0.5">
      {onView && (
        <button type="button" onClick={onView} title="View" aria-label={`View${suffix}`} className={`${btn} hover:bg-brand-light hover:text-brand`}>
          <Eye className="h-4 w-4" />
        </button>
      )}
      {onEdit && (
        <button type="button" onClick={onEdit} title="Edit" aria-label={`Edit${suffix}`} className={`${btn} hover:bg-brand-light hover:text-brand`}>
          <Pencil className="h-4 w-4" />
        </button>
      )}
      {onDelete && (
        <button type="button" onClick={onDelete} title="Delete" aria-label={`Delete${suffix}`} className={`${btn} hover:bg-red-50 hover:text-red-600`}>
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

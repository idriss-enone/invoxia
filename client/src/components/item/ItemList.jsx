import { Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatMoney } from "@/lib/utils";

export default function ItemList({ items, onEdit, onDelete }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <li key={item.id}>
          <Card
            padding="lg"
            className="group relative h-full flex flex-col justify-between transition-colors hover:border-border-strong"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-ink truncate">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="text-left hover:text-accent transition-colors cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    {item.name}
                  </button>
                </h3>
                {item.description && (
                  <p className="text-xs text-ink-muted mt-1 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity shrink-0">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  aria-label={`Modifier ${item.name}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface-2 hover:text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Pencil size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item)}
                  aria-label={`Supprimer ${item.name}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface-2 hover:text-danger transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-baseline gap-1 mt-4">
              <span className="font-display text-xl font-semibold tabular text-accent-strong">
                {formatMoney(item.rate)}
              </span>
              {item.unit && (
                <span className="text-xs text-ink-muted">/ {item.unit}</span>
              )}
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

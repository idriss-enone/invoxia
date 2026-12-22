import { Link, useNavigate } from "react-router-dom";
import { ArrowUpDown, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { formatMoney, formatDate } from "@/lib/utils";

function SortHead({ label, active, order, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Trier par ${label.toLowerCase()} (${
        active && order === "asc" ? "croissant" : "décroissant"
      })`}
      className={cn(
        "inline-flex items-center gap-1 uppercase tracking-wider text-[11px] font-semibold hover:text-ink transition-colors w-fit cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded",
        active ? "text-ink" : "text-ink-muted",
      )}
    >
      {label}
      <ArrowUpDown
        size={11}
        aria-hidden="true"
        className={cn(
          "transition-transform",
          active && order === "asc" && "rotate-180",
        )}
      />
    </button>
  );
}

export function InvoiceList({
  invoices = [],
  sort,
  onToggleSort,
  onDelete,
  isDeleting = false,
}) {
  const nav = useNavigate();

  return (
    <Card padding="none" className="overflow-hidden">
      {/* En-tête desktop */}
      <div className="hidden md:grid grid-cols-[1.4fr_1.6fr_1fr_1fr_0.9fr_auto] gap-4 px-5 py-3 border-b border-border text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
        <span>Facture</span>
        <span>Client</span>
        <SortHead
          label="Émise le"
          active={sort.by === "issue_date"}
          order={sort.order}
          onClick={() => onToggleSort("issue_date")}
        />
        <SortHead
          label="Échéance"
          active={sort.by === "due_date"}
          order={sort.order}
          onClick={() => onToggleSort("due_date")}
        />
        <SortHead
          label="Montant"
          active={sort.by === "total"}
          order={sort.order}
          onClick={() => onToggleSort("total")}
        />
        <span className="text-right">Statut</span>
      </div>

      <ul aria-label="Liste des factures" className="divide-y divide-border">
        {invoices.map((inv) => (
          <li
            key={inv.id}
            className="relative group grid grid-cols-2 md:grid-cols-[1.4fr_1.6fr_1fr_1fr_0.9fr_auto] gap-x-4 gap-y-1 px-5 py-4 hover:bg-surface-2/60 transition-colors items-center"
          >
            <div className="font-semibold text-sm text-ink tabular">
              <Link
                to={`/invoices/${inv.id}`}
                className="focus:outline-none focus-visible:underline after:absolute after:inset-0"
              >
                {inv.invoiceNumber}
              </Link>
            </div>

            <div className="text-sm text-ink truncate order-3 md:order-none col-span-2 md:col-span-1">
              {inv.clientName || (
                <span className="text-ink-muted">Client supprimé</span>
              )}
              {inv.clientCompany && (
                <span className="text-ink-muted"> · {inv.clientCompany}</span>
              )}
              <span className="block md:hidden text-xs text-ink-muted mt-0.5 tabular">
                Émise le {formatDate(inv.issueDate)} · Échéance :{" "}
                {formatDate(inv.dueDate)}
              </span>
            </div>

            <div className="hidden md:block text-sm text-ink-muted tabular">
              {formatDate(inv.issueDate)}
            </div>

            <div className="hidden md:block text-sm text-ink-muted tabular">
              {formatDate(inv.dueDate)}
            </div>

            <div className="text-sm font-semibold text-ink tabular text-right md:text-left">
              {formatMoney(inv.total, inv.currency)}
            </div>

            <div className="relative z-10 flex items-center justify-end gap-1.5">
              <StatusBadge status={inv.effectiveStatus} />
              <div className="flex md:hidden md:group-hover:flex md:group-focus-within:flex items-center gap-0.5 ml-1">
                <button
                  type="button"
                  onClick={() => nav(`/invoices/${inv.id}/edit`)}
                  aria-label={`Modifier la facture ${inv.invoiceNumber}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface hover:text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Pencil size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(inv)}
                  disabled={isDeleting}
                  aria-label={`Supprimer la facture ${inv.invoiceNumber}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface hover:text-danger transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

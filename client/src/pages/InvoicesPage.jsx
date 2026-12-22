import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FileText, Search, X } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/cn";
import { useInvoices, useInvoiceMutations } from "@/hooks/useInvoices";
import Loader from "@/components/ui/Loader";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { SearchInput } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { InvoiceList } from "@/components/invoices/InvoiceList";

const STATUS_TABS = [
  { key: "all", label: "Toutes" },
  { key: "draft", label: "Brouillon" },
  { key: "sent", label: "Envoyées" },
  { key: "paid", label: "Payées" },
  { key: "overdue", label: "En retard" },
];

export default function InvoicesPage() {
  const nav = useNavigate();
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ by: "issue_date", order: "desc" });

  const { data, isLoading, error, refetch, isFetching } = useInvoices({
    status,
    search: search.trim() || undefined,
    sort: sort.by,
    order: sort.order,
  });

  const { remove } = useInvoiceMutations();
  const invoices = data || [];
  const hasFilters = Boolean(search.trim()) || status !== "all";

  function toggleSort(by) {
    setSort((s) =>
      s.by === by
        ? { by, order: s.order === "asc" ? "desc" : "asc" }
        : { by, order: "desc" },
    );
  }

  async function handleDelete(inv) {
    if (!window.confirm(`Supprimer la facture ${inv.invoiceNumber} ?`)) return;

    try {
      await remove.mutateAsync(inv.id);
      toast.success("Facture supprimée");
    } catch {
      toast.error("Impossible de supprimer la facture");
    }
  }


  return (
    <div className="space-y-4 md:space-y-6">
      <PageHeader
        title="Factures"
        description="Créez, suivez et gérez toutes vos factures."
        actions={
          !error && (
            <Button variant="accent" onClick={() => nav("/invoices/new")}>
              <Plus size={16} aria-hidden="true" /> Créer une facture
            </Button>
          )
        }
      />

      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-5">
        <div
          role="tablist"
          aria-label="Filtrer les factures par statut"
          className="flex items-center gap-1 p-1 rounded-full bg-surface border border-border shadow-card max-w-full overflow-x-auto"
        >
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={status === t.key}
              onClick={() => setStatus(t.key)}
              className={cn(
                "h-8 px-4 rounded-full text-xs font-semibold transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                status === t.key
                  ? "bg-ink text-bg"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="w-full md:ml-auto md:w-[320px]">
          <SearchInput
            leftIcon={<Search size={16} aria-hidden="true" />}
            placeholder="Rechercher par numéro ou client..."
            aria-label="Rechercher une facture par numéro ou client"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            rightSlot={
              search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Effacer la recherche"
                  className="h-7 w-7 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface-2 hover:text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )
            }
          />
        </div>
      </div>

      {error ? (
        <ErrorMessage
          title="Impossible de charger les factures"
          error={error}
          onRetry={() => refetch()}
          retryLabel={isFetching ? "Chargement..." : "Réessayer"}
        />
      ) : isLoading ? (
        <div className="space-y-2">
          <Loader
            count={6}
            label="Chargement des factures"
            className="h-16 rounded-2xl"
          />
        </div>
      ) : invoices.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={
            hasFilters
              ? "Aucune facture trouvée"
              : "Aucune facture pour le moment"
          }
          description={
            hasFilters
              ? "Essayez de modifier votre recherche ou vos filtres."
              : "Créez votre première facture pour commencer."
          }
          action={
            hasFilters ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setStatus("all");
                }}
              >
                Réinitialiser les filtres
              </Button>
            ) : (
              <Button variant="accent" onClick={() => nav("/invoices/new")}>
                <Plus size={16} aria-hidden="true" /> Créer une facture
              </Button>
            )
          }
        />
      ) : (
        <InvoiceList
          invoices={invoices}
          sort={sort}
          onToggleSort={toggleSort}
          onDelete={handleDelete}
          isDeleting={remove.isPending}
        />
      )}
    </div>
  );
}

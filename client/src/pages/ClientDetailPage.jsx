import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Plus,
  Pencil,
  Trash2,
  Phone,
  Building2,
  MapPin,
} from "lucide-react";
import toast from "react-hot-toast";
import { Card, CardTitle } from "@/components/ui/Card";
import {
  useClient,
  useDeleteClient,
} from "@/hooks/useClients";
import { formatMoney, formatDate } from "@/lib/utils";
import {computeClientInsights,isInvoiceOverdue,} from "@/lib/clientInsights";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import ErrorMessage from "@/components/ui/ErrorMessage";
import Spinner from "@/components/ui/Spinner";
import ClientFormModal from "@/components/clients/ClientFormModal";
import { ContactRow } from "@/components/clients/ContactRow";
import { MiniStat } from "@/components/clients/MiniStat";
import PaymentStatusChartCard from "@/components/clients/charts/PaymentStatusChartCard";
import BillingChartCard from "@/components/clients/charts/BillingChartCard";

function isOverdue(invoice) {
  return (
    invoice.status === "sent" &&
    invoice.dueDate &&
    new Date(invoice.dueDate) < new Date()
  );
}

function isPaid(invoice) {
  return invoice.status === "paid";
}

const EMPTY_INVOICES = [];
const EMPTY_STATS = { count: 0, totalBilled: 0, outstanding: 0 };


export default function ClientDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { data, isLoading, error, refetch, isFetching } = useClient(id);
  const deleteClient = useDeleteClient();
  const isDeleting = deleteClient.isPending

  const [editOpen, setEditOpen] = useState(false);

  const invoices = data?.invoices || EMPTY_INVOICES;
  const stats = data?.stats || EMPTY_STATS;
  const insights = useMemo(
    () => computeClientInsights(invoices, stats),
    [invoices, stats],
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Spinner size="md" label="Chargement de la fiche client" />
      </div>
    );
  }

  if (error && error?.status !== 404) {
    return (
      <ErrorMessage
        title="Impossible de charger ce client"
        error={error}
        onRetry={() => refetch()}
        retryLabel={isFetching ? "Chargement..." : "Réessayer"}
      />
    );
  }

  if (!data?.client) {
    return (
      <EmptyState
        icon={Mail}
        title="Client introuvable"
        description="Il a peut-être été supprimé."
        action={
          <Button variant="outline" onClick={() => nav("/clients")}>
            Retour aux clients
          </Button>
        }
      />
    );
  }

  const client = data.client;

  const openEdit = () => {
    setEditOpen(true);
  };

  const closeEdit = () => {
    setEditOpen(false);
  };

  async function onDelete() {
    if (
      !window.confirm(
        `Supprimer ${client.name} ? Ses factures seront conservées mais dissociées.`,
      )
    ) {
      return;
    }

    try {
      await deleteClient.mutateAsync(id);
      toast.success("Client supprimé");
      nav("/clients");
    } catch {
      toast.error("Impossible de supprimer le client");
    }
  }

  return (
    <div>
      {/* En-tête */}
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => nav("/clients")}
            aria-label="Retour à la liste des clients"
            className="h-9 w-9 rounded-full flex items-center justify-center border border-border bg-surface text-ink-muted hover:text-ink hover:bg-surface-2 transition-colors cursor-pointer shadow-card shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3 min-w-0">
            <div
              aria-hidden="true"
              className="h-12 w-12 rounded-full bg-accent-soft text-accent-strong flex items-center justify-center font-semibold text-lg shrink-0"
            >
              {client.name?.[0]?.toUpperCase() || "?"}
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-ink truncate">
                {client.name}
              </h1>
              {client.company && (
                <p className="text-sm text-ink-muted truncate">
                  {client.company}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="accent"
            onClick={() => nav(`/invoices/new?client=${id}`)}
          >
            <Plus size={15} aria-hidden="true" /> Nouvelle facture
          </Button>
          <Button variant="outline" onClick={openEdit}>
            <Pencil size={15} aria-hidden="true" /> Modifier
          </Button>
          <Button
            variant="ghost"
            onClick={onDelete}
            disabled={isDeleting}
            aria-label={
              isDeleting ? `Suppression de ${client.name}` : `Supprimer ${client.name}`
            }
            className="text-danger hover:bg-danger/10"
          >
            {isDeleting ? (
              <Spinner size="sm" label="Suppression en cours" />
            ) : (
              <Trash2 size={15} aria-hidden="true" />
            )}
          </Button>

        </div>
      </div>

      {/* Statistiques clés */}
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <MiniStat label="Factures" value={stats?.count ?? 0} />
        <MiniStat
          label="Total facturé"
          value={formatMoney(stats?.totalBilled)}
        />
        <MiniStat
          label="À encaisser"
          value={formatMoney(stats?.outstanding)}
          warn={stats?.outstanding > 0}
        />
      </dl>

      {/* Coordonnées & Historique des factures */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="space-y-5">
          <Card padding="lg">
            <CardTitle className="mb-4">Coordonnées</CardTitle>
            <div className="space-y-3">
              <ContactRow
                icon={Mail}
                label="E-mail"
                value={client.email}
                href={client.email ? `mailto:${client.email}` : null}
              />
              <ContactRow
                icon={Phone}
                label="Téléphone"
                value={client.phone}
                href={client.phone ? `tel:${client.phone}` : null}
              />
              <ContactRow
                icon={Building2}
                label="Entreprise"
                value={client.company}
              />
              <ContactRow
                icon={MapPin}
                label="Adresse"
                value={client.address}
              />
            </div>

            {client.notes && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold mb-1">
                  Remarques
                </div>
                <p className="text-sm text-ink">{client.notes}</p>
              </div>
            )}
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card padding="lg">
            <CardTitle className="mb-4">Historique des factures</CardTitle>
            {invoices.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-ink-muted">
                  Aucune facture pour ce client.
                </p>
                <Button
                  variant="soft"
                  size="sm"
                  className="mt-3"
                  onClick={() => nav(`/invoices/new?client=${id}`)}
                >
                  <Plus size={14} aria-hidden="true" /> Créer une facture
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {invoices.map((inv) => (
                  <button
                    type="button"
                    key={inv.id}
                    onClick={() => nav(`/invoices/${inv.id}`)}
                    className="w-full flex items-center gap-3 py-3 px-2 -mx-2 rounded-xl text-left cursor-pointer transition-colors hover:bg-surface-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-ink tabular">
                        {inv.invoiceNumber}
                      </div>
                      <div className="text-xs text-ink-muted">
                        Émise le {formatDate(inv.issueDate)} · Échéance :{" "}
                        {formatDate(inv.dueDate)}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-ink tabular shrink-0">
                      {formatMoney(inv.total, inv.currency)}
                    </div>
                    <StatusBadge
                      status={isInvoiceOverdue(inv) ? "overdue" : inv.status}
                    />
                  </button>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Graphiques d'analyse */}
      {invoices.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5 items-start">
          <PaymentStatusChartCard insights={insights} />
          <div className="lg:col-span-2">
            <BillingChartCard insights={insights} />
          </div>
        </div>
      )}

      <ClientFormModal
        open={editOpen}
        onClose={closeEdit}
        client={client}
      />
    </div>
  );
}

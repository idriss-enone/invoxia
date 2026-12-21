import { useMemo, useState } from "react";
import {
  useClients
} from "@/hooks/useClients";
import { Plus, Users, Search, X } from "lucide-react";
import Loader from "@/components/ui/Loader";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { SearchInput } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { ClientList } from "@/components/clients/ClientList";
import ClientFormModal from "@/components/clients/ClientFormModal";


export default function ClientPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data, isLoading, error, refetch, isFetching } = useClients();

  const onClose = () => {
    setModalOpen(false);
  };

  const onCreate = () => {
    setModalOpen(true);
  };


  const clients = useMemo(() => {
    const list = data || [];
    const q = search.trim().toLowerCase();
    if (!q) return list;

    return list.filter(
      (c) =>
        c.name?.toLowerCase().includes(q) ||
        c.company?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q),
    );
  }, [data, search]);

  const hasAnyClient = (data?.length || 0) > 0;

  return (
    <div className="space-y-4 md:space-y-6">
      <PageHeader
        title="Clients"
        description="Tous ceux que vous facturez, avec leurs totaux en un coup d'œil."
        actions={
          !error && (
            <Button variant="accent" onClick={onCreate}>
              <Plus size={16} aria-hidden="true" /> Ajouter un client
            </Button>
          )
        }
      />

      {error ? (
        <ErrorMessage
          title="Impossible de charger la liste des clients"
          error={error}
          onRetry={() => refetch()}
          retryLabel={isFetching ? "Chargement..." : "Réessayer"}
        />
      ) : (
        <>
          {hasAnyClient && (
            <div className="mb-5 w-full sm:w-[320px]">
              <SearchInput
                leftIcon={<Search size={16} aria-hidden="true" />}
                placeholder="Rechercher un client..."
                aria-label="Rechercher un client par nom, entreprise ou e-mail"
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
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Loader
                count={6}
                label="Chargement des clients"
                className="h-[150px] rounded-3xl"
              />
            </div>
          ) : clients.length === 0 ? (
            <EmptyState
              icon={Users}
              title={
                search ? "Aucun client trouvé" : "Aucun client pour le moment"
              }
              description={
                search
                  ? "Essayez un autre nom, une entreprise ou une adresse e-mail."
                  : "Ajoutez votre premier client pour commencer à le facturer."
              }
              action={
                search ? (
                  <Button variant="outline" onClick={() => setSearch("")}>
                    Réinitialiser la recherche
                  </Button>
                ) : (
                  <Button variant="accent" onClick={onCreate}>
                    <Plus size={16} aria-hidden="true" /> Ajouter un client
                  </Button>
                )
              }
            />
          ) : (
            <ClientList clients={clients} />
          )}
        </>
      )}

      <ClientFormModal open={modalOpen} onClose={onClose} />
      
    </div>
  );
}

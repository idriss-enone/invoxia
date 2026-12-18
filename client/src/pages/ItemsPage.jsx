import { useState } from "react";
import { Plus, Package } from "lucide-react";
import toast from "react-hot-toast";
import { useItems } from "@/hooks/useItems";
import Loader from "@/components/ui/Loader";
import { EmptyState } from "@/components/ui/EmptyState";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import ItemList from "@/components/item/ItemList";
import ItemForm from "@/components/item/ItemForm";

const EMPTY_FORM = { name: "", description: "", rate: 0, unit: "" };

export default function Items() {
  const {
    items,
    isLoading,
    isError,
    error: queryError,
    refetch,
    create,
    update,
    remove,
  } = useItems();

  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const isSaving = create.isPending || update.isPending;

  const closeModal = () => setModalOpen(false);
  const openModal = () => setModalOpen(true);

  const setField = (field) => (e) => {
    if (field === "name" && formError) setFormError("");
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const onCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError("");
    openModal();
  };

  const onEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name,
      description: item.description || "",
      rate: item.rate || 0,
      unit: item.unit || "",
    });
    setFormError("");
    openModal();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Le nom est requis.");
      return;
    }

    setFormError("");
    try {
      const payload = { ...form, rate: Number(form.rate) || 0 };
      if (editing) {
        await update.mutateAsync({ id: editing.id, payload });
        toast.success("Article modifié");
      } else {
        await create.mutateAsync(payload);
        toast.success("Article créé");
      }
      closeModal();
    } catch (err) {
      setFormError(err.message || "Impossible d'enregistrer l'article");
    }
  };

  const onDelete = async (item) => {
    if (!window.confirm(`Supprimer « ${item.name} » ?`)) return;

    try {
      await remove.mutateAsync(item.id);
      toast.success("Service supprimé");
    } catch {
      toast.error("Échec de la suppression");
    }
  };

  return (
    <div>
      <PageHeader
        title="Articles & Services"
        description="Produits et prestations réutilisables à insérer dans vos factures."
        actions={
          !isError && (
            <Button variant="accent" onClick={onCreate}>
              <Plus size={16} aria-hidden="true" /> Ajouter un article
            </Button>
          )
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Loader
            count={6}
            label="Chargement des articles"
            className="h-[120px] rounded-3xl"
          />
        </div>
      ) : isError ? (
        <ErrorMessage
          title="Impossible de charger les articles"
          message={queryError?.message}
          onRetry={refetch}
        />
      ) : !items?.length ? (
        <EmptyState
          icon={Package}
          title="Aucun article enregistré"
          description="Enregistrez vos prestations habituelles et leurs tarifs pour facturer plus vite."
          action={
            <Button variant="accent" onClick={onCreate}>
              <Plus size={16} aria-hidden="true" /> Ajouter un article
            </Button>
          }
        />
      ) : (
        <ItemList items={items} onEdit={onEdit} onDelete={onDelete} />
      )}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? "Modifier l'article" : "Ajouter un article"}
      >
        <ItemForm
          form={form}
          error={formError}
          saving={isSaving}
          isEditing={Boolean(editing)}
          setField={setField}
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}

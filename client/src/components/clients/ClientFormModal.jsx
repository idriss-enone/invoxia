import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import Modal from "@/components/ui/Modal";
import AlertBanner from "@/components/ui/AlertBanner";
import Spinner from "@/components/ui/Spinner";
import { useCreateClient, useUpdateClient } from "@/hooks/useClients";

function getInitialForm(client) {
  return {
    name: client?.name || "",
    email: client?.email || "",
    company: client?.company || "",
    phone: client?.phone || "",
    address: client?.address || "",
    notes: client?.notes || "",
  };
}

export default function ClientFormModal({ open, onClose, client }) {
  const isEditing = Boolean(client);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <Modal
      open={open}
      onClose={isSaving ? () => {} : onClose}
      title={isEditing ? "Modifier le client" : "Ajouter un client"}
    >
      {open && (
        <ClientFormContent
          key={client?.id ?? "new"}
          onClose={onClose}
          client={client}
          onSavingChange={setIsSaving}
        />
      )}
    </Modal>
  );
}

function ClientFormContent({ onClose, client, onSavingChange }) {
  const isEditing = Boolean(client);

  const [form, setForm] = useState(() => getInitialForm(client));
  const [formError, setFormError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const createClient = useCreateClient();
  const updateClient = useUpdateClient();
  const isSaving = createClient.isPending || updateClient.isPending;

  const setField = (field) => (e) => {
    if (field === "name" && formError) setFormError("");
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError("Le nom du client est obligatoire.");
      return;
    }

    setFormError("");
    setSubmitError("");
    onSavingChange(true);

    try {
      if (isEditing) {
        await updateClient.mutateAsync({ id: client.id, payload: form });
        onClose();
        toast.success("Client modifié");
      } else {
        await createClient.mutateAsync(form);
        onClose();
        toast.success("Client ajouté");
      }
    } catch (err) {
      setSubmitError(
        err?.message ||
          (isEditing
            ? "Impossible de modifier le client."
            : "Impossible d'ajouter le client."),
      );
    } finally {
      onSavingChange(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AlertBanner
        type="danger"
        message={submitError}
        className="p-2.5 text-xs"
      />

      <Input
        label="Nom"
        required
        value={form.name}
        placeholder="Tech Connect Group"
        onChange={setField("name")}
        error={formError}
        disabled={isSaving}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="E-mail"
          type="email"
          value={form.email}
          placeholder="facturation@entreprise.cm"
          onChange={setField("email")}
          disabled={isSaving}
        />
        <Input
          label="Entreprise"
          value={form.company}
          placeholder="Tech Connect"
          onChange={setField("company")}
          disabled={isSaving}
        />
      </div>

      <Input
        label="Téléphone"
        type="tel"
        value={form.phone}
        placeholder="+237 697 22 26 19"
        onChange={setField("phone")}
        disabled={isSaving}
      />

      <Input
        label="Adresse"
        value={form.address}
        placeholder="Rue Joss, Douala"
        onChange={setField("address")}
        disabled={isSaving}
      />

      <Textarea
        label="Notes"
        rows={2}
        value={form.notes}
        optional
        placeholder="Informations complémentaires..."
        onChange={setField("notes")}
        disabled={isSaving}
      />

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={isSaving}
          className="w-full sm:w-auto"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          variant="accent"
          disabled={isSaving}
          className="w-full sm:w-auto"
        >
          {isSaving && (
            <Spinner size="sm" tone="light" label="Enregistrement..." />
          )}
          {isEditing ? "Modifier" : "Ajouter"}
        </Button>
      </div>
    </form>
  );
}

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import AlertBanner from "@/components/ui/AlertBanner";
import Spinner from "@/components/ui/Spinner";

export default function ClientForm({
  form,
  error,
  submitError,
  saving,
  isEditing,
  setField,
  onSubmit,
  onCancel,
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <AlertBanner type="danger" message={submitError} />

      <Input
        label="Nom"
        required
        value={form.name}
        placeholder="Tech Connect Group"
        onChange={setField("name")}
        error={error}
        disabled={saving}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="E-mail"
          type="email"
          value={form.email}
          placeholder="facturation@entreprise.cm"
          onChange={setField("email")}
          disabled={saving}
        />
        <Input
          label="Entreprise"
          value={form.company}
          placeholder="Tech Connect"
          onChange={setField("company")}
          disabled={saving}
        />
      </div>

      <Input
        label="Téléphone"
        type="tel"
        value={form.phone}
        placeholder="+237 697 22 26 19"
        onChange={setField("phone")}
        disabled={saving}
      />

      <Input
        label="Adresse"
        value={form.address}
        placeholder="Rue Joss, Douala"
        onChange={setField("address")}
        disabled={saving}
      />

      <Textarea
        label="Notes"
        rows={2}
        value={form.notes}
        optional
        placeholder="Informations complémentaires..."
        onChange={setField("notes")}
        disabled={saving}
      />

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={saving}
          className="w-full sm:w-auto"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          variant="accent"
          disabled={saving}
          className="w-full sm:w-auto"
        >
          {saving && (
            <Spinner size="sm" tone="light" label="Enregistrement..." />
          )}
          {isEditing ? "Enregistrer" : "Ajouter"}
        </Button>
      </div>
    </form>
  );
}

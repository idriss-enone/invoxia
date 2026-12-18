import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";

const ItemForm = ({
  form,
  error,
  saving,
  isEditing,
  setField,
  onCancel,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Nom"
        required
        placeholder="Développement Frontend"
        onChange={setField("name")}
        value={form?.name || ""}
        error={error || ""}
      />
      <Input
        label="Description"
        placeholder="Courte description de la prestation"
        onChange={setField("description")}
        value={form?.description || ""}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Tarif"
          type="number"
          min="0"
          step="1"
          onChange={setField("rate")}
          value={form?.rate ?? ""}
          className="tabular"
        />

        <Input
          label="Unité"
          onChange={setField("unit")}
          value={form?.unit || ""}
          placeholder="heure / projet"
        />
      </div>
      <div className="flex items-center justify-end gap-2 pt-4 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" variant="accent" disabled={saving}>
          {saving && <Spinner size="sm" tone="light" label="Enregistrement..." />}
          {isEditing ? "Enregistrer" : "Ajouter"}
        </Button>
      </div>
    </form>
  );
};

export default ItemForm;

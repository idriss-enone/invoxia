import { WifiOff } from "lucide-react";
import {Button} from "@/components/ui/Button";

const ServerUnreachable = ({ retry }) => {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="grid min-h-dvh place-items-center bg-[var(--bg)] px-6 text-center"
    >
      <div className="flex max-w-sm flex-col items-center">
        <div
          className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-[var(--danger)]/10 text-[var(--danger)]"
          aria-hidden="true"
        >
          <WifiOff size={24} />
        </div>

        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
          Serveur injoignable
        </h1>

        <p className="mt-2 mb-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          Impossible de joindre le serveur. Vérifiez votre connexion, puis
          réessayez. Votre session est conservée.
        </p>

        <Button type="button" onClick={retry} className="w-full sm:w-auto">
          Réessayer
        </Button>
      </div>
    </div>
  );
};

export default ServerUnreachable;

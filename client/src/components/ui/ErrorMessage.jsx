import { AlertTriangle, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import {Button} from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function ErrorMessage({
  title = "Une erreur est survenue",
  message,
  error,
  onRetry,
  retryLabel = "Réessayer",
  className,
}) {
  // Extraction intelligente du message d'erreur (Axios, Fetch ou Error JS standard)
  const resolvedMessage =
    message ||
    error?.response?.data?.message ||
    error?.message ||
    "Impossible de charger les données pour le moment. Vérifiez votre connexion internet et réessayez.";

  return (
    <section
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={cn("w-full", className)}
    >
      <Card
        padding="lg"
        className="flex flex-col items-center justify-center text-center py-10 px-4 sm:py-14 sm:px-6 border-[var(--danger)]/20 bg-[var(--surface)]"
      >
        {/* Icône décorative masquée aux lecteurs d'écran */}
        <div
          aria-hidden="true"
          className="h-14 w-14 rounded-2xl bg-[var(--danger)]/10 text-[var(--danger)] flex items-center justify-center mb-4 shrink-0"
        >
          <AlertTriangle size={24} strokeWidth={2} />
        </div>

        {/* Titre sémantique */}
        <h2 className="font-display text-base sm:text-lg font-semibold tracking-tight text-[var(--ink)]">
          {title}
        </h2>

        {/* Description lisible et contrainte en largeur */}
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1.5 max-w-md leading-relaxed">
          {resolvedMessage}
        </p>

        {/* Bouton d'action pour relancer la requête */}
        {onRetry && (
          <div className="mt-6">
            <Button
              type="button"
              variant="accent"
              onClick={onRetry}
              className="w-full sm:w-auto gap-2"
            >
              <RefreshCw size={16} aria-hidden="true" />
              <span>{retryLabel}</span>
            </Button>
          </div>
        )}
      </Card>
    </section>
  );
}
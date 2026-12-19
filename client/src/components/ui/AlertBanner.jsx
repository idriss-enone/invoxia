import { motion } from "framer-motion";
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

const variants = {
  warn: {
    container:
      "bg-[var(--warning)]/10 border-[var(--warning)]/25 text-[var(--warning)]",
    iconBox: "bg-[var(--warning)]/15 text-[var(--warning)]",
    closeBtn:
      "text-[var(--warning)] hover:bg-[var(--warning)]/15 focus-visible:ring-[var(--warning)]",
    icon: AlertTriangle,
    srLabel: "Avertissement :",
  },
  danger: {
    container:
      "bg-[var(--danger)]/10 border-[var(--danger)]/25 text-[var(--danger)]",
    iconBox: "bg-[var(--danger)]/15 text-[var(--danger)]",
    closeBtn:
      "text-[var(--danger)] hover:bg-[var(--danger)]/15 focus-visible:ring-[var(--danger)]",
    icon: AlertCircle,
    srLabel: "Erreur :",
  },
  success: {
    container:
      "bg-[var(--success)]/10 border-[var(--success)]/25 text-[var(--success)]",
    iconBox: "bg-[var(--success)]/15 text-[var(--success)]",
    closeBtn:
      "text-[var(--success)] hover:bg-[var(--success)]/15 focus-visible:ring-[var(--success)]",
    icon: CheckCircle2,
    srLabel: "Succès :",
  },
  info: {
    container:
      "bg-[var(--accent)]/10 border-[var(--accent)]/25 text-[var(--accent)]",
    iconBox: "bg-[var(--accent)]/15 text-[var(--accent-strong)]",
    closeBtn:
      "text-[var(--accent-strong)] hover:bg-[var(--accent)]/15 focus-visible:ring-[var(--accent)]",
    icon: Info,
    srLabel: "Information :",
  },
};

/**
 * Alerte en ligne.
 * - title : phrase courte en gras (facultatif)
 * - message : détail (facultatif si children)
 * - action : un bouton, par exemple « Réessayer » (facultatif)
 * - onClose : si fourni, affiche le bouton de fermeture ; c'est le parent qui masque l'alerte
 */
export function AlertBanner({
  type = "info",
  title,
  message,
  children,
  action,
  onClose,
  className,
}) {
  const reduce = useReducedMotion();

  if (!title && !message && !children) return null;

  const variant = variants[type] ?? variants.info;
  const Icon = variant.icon;
  // Seule une erreur interrompt le lecteur d'écran ; le reste est annoncé poliment
  const role = type === "danger" ? "alert" : "status";

  return (
    <motion.div
      role={role}
      initial={{ opacity: 0, y: reduce ? 0 : -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      className={cn(
        "flex items-start justify-between gap-3 rounded-2xl border p-3 text-sm",
        variant.container,
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
            variant.iconBox,
          )}
        >
          <Icon size={17} strokeWidth={2} />
        </span>

        <div className="min-w-0 pt-1">
          <p className="font-semibold leading-snug">
            <span className="sr-only">{variant.srLabel} </span>
            {title ?? message}
          </p>
          {title && message && (
            <p className="mt-0.5 leading-snug text-[var(--ink-muted)]">
              {message}
            </p>
          )}
          {children}
          {action && <div className="mt-3">{action}</div>}
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer l'alerte"
          className={cn(
            "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl transition",
            "focus-visible:outline-none focus-visible:ring-2",
            variant.closeBtn,
          )}
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </motion.div>
  );
}

export default AlertBanner;

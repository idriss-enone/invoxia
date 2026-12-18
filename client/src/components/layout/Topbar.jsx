import { Menu, Search, Sun, Moon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { IconButton } from "@/components/ui/IconButton";
import { NotificationsPopover } from "@/components/layout/NotificationsPopover";

export function Topbar({ onOpenPalette, onOpenMenu, mobileNavOpen = false }) {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();
  const firstName = user?.name?.split(" ")[0] || "vous";
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/i.test(navigator.platform);

  return (
    <header className="flex items-start justify-between gap-4 sm:gap-6 mb-8">
      <div className="flex items-start gap-3 min-w-0">
        <IconButton
          onClick={onOpenMenu}
          aria-label="Ouvrir le menu de navigation"
          aria-expanded={mobileNavOpen}
          className="md:hidden mt-1 shrink-0"
        >
          <Menu size={18} aria-hidden="true" />
        </IconButton>

        <div className="min-w-0">
          <h1 className="font-display text-[clamp(24px,3vw,38px)] font-semibold leading-tight text-ink truncate">
            Bonjour, {firstName}.
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Voici un aperçu de votre facturation aujourd'hui.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenPalette}
          className="hidden lg:flex items-center gap-3 h-11 w-[360px] rounded-full bg-surface border border-border pl-5 pr-1.5 shadow-card transition-shadow hover:shadow-hover text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <Search
            size={16}
            aria-hidden="true"
            className="text-ink-muted shrink-0"
          />
          <span className="flex-1 text-sm text-ink-muted truncate">
            Rechercher une facture, un client ou une page…
          </span>
          <kbd className="inline-flex items-center gap-0.5 text-[10px] px-2 h-7 rounded-full bg-surface-2 text-ink-muted border border-border font-semibold">
            {isMac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>

        <IconButton
          onClick={onOpenPalette}
          aria-label="Rechercher"
          title="Rechercher"
          className="lg:hidden"
        >
          <Search size={16} aria-hidden="true" />
        </IconButton>

        <IconButton
          onClick={toggle}
          aria-label={
            theme === "light"
              ? "Activer le thème sombre"
              : "Activer le thème clair"
          }
          title={theme === "light" ? "Thème sombre" : "Thème clair"}
        >
          {theme === "light" ? (
            <Moon size={16} aria-hidden="true" />
          ) : (
            <Sun size={16} aria-hidden="true" />
          )}
        </IconButton>

        <NotificationsPopover />
      </div>
    </header>
  );
}

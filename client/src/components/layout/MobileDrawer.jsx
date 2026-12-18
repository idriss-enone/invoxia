import { useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { NAV_ITEMS } from "@/constants/navigation";
import AILogo from "@/components/layout/AILogo";
import { cn } from "@/lib/cn";

export function MobileDrawer({ open, onClose }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const displayName = user?.name || "Compte";
  const displayEmail = user?.email || "";
  const initial = user?.name?.[0]?.toUpperCase() || "?";

  // Ferme automatiquement le menu lors d'un changement de page
  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="md:hidden fixed inset-0 z-50 flex"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-ink/30 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[280px] max-w-[82vw] h-full bg-surface border-r border-border shadow-hover flex flex-col justify-between p-5"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <Link
                  to="/dashboard"
                  aria-label="Invoxia — Tableau de bord"
                  className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <AILogo />
                  <span className="font-display text-lg font-semibold text-ink">
                    Invoxia
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer le menu"
                  className="h-9 w-9 rounded-full flex items-center justify-center text-ink-muted hover:bg-surface-2 hover:text-ink transition-colors cursor-pointer"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Navigation principale mobile">
                <ul className="space-y-1">
                  {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
                    <li key={to}>
                      <NavLink
                        to={to}
                        className={({ isActive }) =>
                          cn(
                            "flex items-center gap-3 h-11 px-3.5 rounded-2xl text-sm font-medium transition-colors",
                            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                            isActive
                              ? "bg-ink text-bg shadow-card"
                              : "text-ink-muted hover:bg-surface-2 hover:text-ink",
                          )
                        }
                      >
                        <Icon size={18} strokeWidth={2} aria-hidden="true" />
                        <span>{label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pt-4 border-t border-border space-y-1.5">
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 h-11 px-3.5 rounded-2xl text-sm font-medium transition-colors",
                    isActive
                      ? "bg-ink text-bg shadow-card"
                      : "text-ink-muted hover:bg-surface-2 hover:text-ink",
                  )
                }
              >
                <Settings size={18} strokeWidth={2} aria-hidden="true" />
                <span>Paramètres</span>
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  logout();
                }}
                className="w-full flex items-center gap-3 h-11 px-3.5 rounded-2xl text-sm font-medium text-danger hover:bg-danger/10 transition-colors cursor-pointer"
              >
                <LogOut size={18} strokeWidth={2} aria-hidden="true" />
                <span>Se déconnecter</span>
              </button>

              <div className="flex items-center gap-3 pt-3 mt-2 border-t border-border px-1">
                <div
                  aria-hidden="true"
                  className="h-10 w-10 rounded-full bg-accent-soft text-accent-strong font-semibold flex items-center justify-center text-sm shrink-0"
                >
                  {initial}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-ink truncate">
                    {displayName}
                  </div>
                  {displayEmail && (
                    <div className="text-[11px] text-ink-muted truncate">
                      {displayEmail}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

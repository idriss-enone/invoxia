import { NavLink, Link } from "react-router-dom";
import { Settings, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/cn";
import { NAV_ITEMS } from "@/constants/navigation";
import AILogo from "@/components/layout/AILogo";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const W_OPEN =
  "group-hover/sidebar:w-[200px] group-has-[:focus-visible]/sidebar:w-[200px]";
const FADE_IN =
  "group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 group-hover/sidebar:delay-100 " +
  "group-has-[:focus-visible]/sidebar:opacity-100 group-has-[:focus-visible]/sidebar:translate-x-0 group-has-[:focus-visible]/sidebar:delay-100";

const FOCUS_RING =
  "rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const ROW_BASE = cn(
  "relative flex items-center h-11 w-11 rounded-2xl overflow-hidden",
  W_OPEN,
  "transition-[width,background-color,color,box-shadow] duration-300",
  EASE,
  "motion-reduce:transition-none",
);

const LABEL_BASE = cn(
  "text-sm font-medium whitespace-nowrap pr-4 opacity-0 -translate-x-1",
  "transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
  FADE_IN,
);

const ROW_ACTIVE = "bg-ink text-bg shadow-card";
const ROW_IDLE = "text-ink-muted hover:bg-surface-2 hover:text-ink";

function Row({ icon: Icon, label, isActive }) {
  return (
    <span className={cn(ROW_BASE, isActive ? ROW_ACTIVE : ROW_IDLE)}>
      <span className="h-11 w-11 flex items-center justify-center shrink-0">
        <Icon size={18} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className={LABEL_BASE}>{label}</span>
    </span>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink to={to} className={cn("block", FOCUS_RING)}>
      {({ isActive }) => <Row icon={icon} label={label} isActive={isActive} />}
    </NavLink>
  );
}

function ActionRow({ icon, label, onClick, to }) {
  if (to) return <NavItem to={to} icon={icon} label={label} />;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("block cursor-pointer", FOCUS_RING)}
    >
      <Row icon={icon} label={label} isActive={false} />
    </button>
  );
}

export function Sidebar() {
  const { user, logout } = useAuth();
  const displayName = user?.name || "Compte";
  const displayEmail = user?.email || "";
  const initial = user?.name?.[0]?.toUpperCase() || "?";

  return (
    <aside
      aria-label="Menu latéral"
      className={cn(
        "group/sidebar hidden shrink-0 h-[calc(100vh-32px)] sticky top-4 left-4",
        "md:flex flex-col items-center justify-between py-5 rounded-3xl",
        "bg-surface border border-border shadow-card overflow-hidden",
        "w-[88px] hover:w-[248px] has-[:focus-visible]:w-[248px]",
        "transition-[width] duration-300",
        EASE,
        "motion-reduce:transition-none",
      )}
    >
      <div className="flex flex-col items-center gap-6 w-full">
        <Link
          to="/dashboard"
          aria-label="Invoxia — Tableau de bord"
          className={cn(
            "flex items-center h-14 w-14 shrink-0",
            W_OPEN,
            "transition-[width] duration-300",
            EASE,
            "motion-reduce:transition-none",
            FOCUS_RING,
          )}
        >
          <span className="h-12 w-12 flex items-center justify-center shrink-0">
            <AILogo />
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "ml-2 font-display text-base font-semibold text-ink whitespace-nowrap",
              "opacity-0 -translate-x-1",
              "transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
              FADE_IN,
            )}
          >
            Invoxia
          </span>
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="flex flex-col items-center gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavItem {...item} />
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex flex-col items-center gap-2 w-full shrink-0 p-1">
        <ActionRow icon={Settings} label="Paramètres" to="/settings" />
        <ActionRow icon={LogOut} label="Se déconnecter" onClick={logout} />

        <div
          className={cn(
            "flex items-center h-12 mt-1 w-10 overflow-hidden",
            W_OPEN,
            "transition-[width] duration-300",
            EASE,
            "motion-reduce:transition-none",
          )}
        >
          <div
            aria-hidden="true"
            className="h-10 w-10 rounded-full bg-accent-soft text-accent-strong font-semibold flex items-center justify-center text-sm ring-2 ring-surface shrink-0"
          >
            {initial}
          </div>
          <div
            className={cn(
              "ml-3 min-w-0 flex-1",
              "opacity-0 -translate-x-1",
              "transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
              FADE_IN,
            )}
          >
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
    </aside>
  );
}

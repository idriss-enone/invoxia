import useAuth from "@/hooks/useAuth";
import Button from "@/components/ui/Button";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <main className="grid min-h-dvh place-items-center bg-[var(--bg)] px-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--ink)]">
          Bonjour {user?.name}
        </h1>
        <p className="mt-2 text-[var(--ink-muted)]">
          Tableau de bord en construction.
        </p>
        <Button variant="outline" className="mt-6" onClick={logout}>
          Se déconnecter
        </Button>
      </div>
    </main>
  );
}

import SkipLink from "@/components/ui/SkipLink";
import { BrandPanel } from "./BrandPanel";

export function AuthLayout({ children, headline, subhead }) {
  return (
    <div className="min-h-dvh flex bg-[var(--bg)] p-3 sm:p-4 gap-0 lg:gap-4">
      <SkipLink />

      {/* Colonne de gauche — formulaire */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10 focus:outline-none"
      >
        <div className="w-full max-w-[400px]">{children}</div>
      </main>

      {/* Colonne de droite — panneau visuel de marque (desktop uniquement) */}
      <BrandPanel headline={headline} subhead={subhead} />
    </div>
  );
}

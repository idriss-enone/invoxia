import { Link } from "react-router-dom";
import AILogo from "@/components/layout/AILogo";

export default function LandingFooter() {
  return (
    <footer className="border-t border-black/[0.05]">
      <div className="max-w-[1400px] mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="Accueil Invoxia"
          className="flex items-center gap-2.5 rounded-lg"
        >
          <AILogo aria-hidden="true" />
          <span className="font-display font-semibold">Invoxia</span>
        </Link>

        <p className="text-sm text-[#5a6f6a]">
          © {new Date().getFullYear()} Invoxia · Propulsé par Neon + Gemini
        </p>

        <nav
          aria-label="Navigation du pied de page"
          className="flex items-center gap-4"
        >
          <Link
            to="/login"
            className="text-sm font-semibold text-[#0f766e] hover:underline"
          >
            Se connecter
          </Link>
          <Link
            to="/register"
            className="text-sm font-semibold text-[#0f766e] hover:underline"
          >
            Commencer
          </Link>
        </nav>
      </div>
    </footer>
  );
}

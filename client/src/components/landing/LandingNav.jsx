import { Link } from "react-router-dom";
import {
  ArrowRight
} from "lucide-react";
import AILogo from "@/components/layout/AILogo";

export default function LandingNav() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/70 border-b border-black/[0.05]">
      <div className="max-w-[1400px] mx-auto px-5 h-16 flex items-center justify-between">
        {/* Lien retour à l'accueil sur le logo */}
        <Link
          to="/"
          aria-label="Accueil Invoxia"
          className="flex items-center gap-2.5 rounded-lg"
        >
          <AILogo />
          <span className="font-display font-semibold text-lg">Invoxia</span>
        </Link>

        {/*  Navigation */}
        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-2"
        >
          <Link
            to="/login"
            className="h-10 px-4 rounded-full text-sm font-semibold hover:bg-black/[0.04] flex items-center transition-colors"
          >
            Se connecter
          </Link>
          <Link
            to="/register"
            className="group h-10 px-5 rounded-full text-sm font-semibold text-white flex items-center gap-1.5 shadow-[0_8px_24px_-8px_rgba(13,148,136,0.6)] hover:shadow-[0_12px_30px_-8px_rgba(13,148,136,0.75)] transition-all"
            style={{
              background: "linear-gradient(135deg,#14b8a6,#0d9488 50%,#0f766e)",
            }}
          >
            Commencer{" "}
            <ArrowRight
              aria-hidden="true"
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </nav>
      </div>
    </header>
  );
}
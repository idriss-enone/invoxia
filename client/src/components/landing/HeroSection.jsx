import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check } from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import InvoiceWall from "./InvoiceWall";

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* halos lumineux d'arrière-plan */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(45,212,191,0.22), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-20 right-0 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.16), transparent 70%)",
        }}
      />
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_1fr] xl:grid-cols-[1fr_1.35fr] gap-10 items-center pt-16 lg:pt-24 pb-16">
        {/* Gauche : texte */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-black/[0.05] text-[#0f766e] text-xs font-semibold shadow-sm">
            <Sparkles aria-hidden="true" size={13} /> Facturation propulsée par l'IA
          </span>
          <h1
            id="hero-title"
            className="font-display text-[clamp(40px,6.4vw,62px)] font-semibold leading-[0.98] tracking-tight mt-6"
          >
            La facturation qui
            <br />
            <span
              style={{
                background:
                  "linear-gradient(120deg,#0f766e,#14b8a6 55%,#2dd4bf)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              se fait toute seule.
            </span>
          </h1>
          <p className="text-lg text-[#4a5f5a] mt-6 max-w-lg leading-relaxed">
            Créez de belles factures, suivez vos paiements et laissez l'IA lire
            vos reçus, rédiger vos relances et résumer votre chiffre d'affaires,
            pour vous consacrer à ce qui compte vraiment.
          </p>
          <div className="flex items-center gap-3 mt-8">
            <Link
              to="/register"
              className="group h-12 px-7 rounded-full text-sm font-semibold text-white flex items-center gap-2 shadow-[0_12px_30px_-8px_rgba(13,148,136,0.65)] hover:shadow-[0_16px_38px_-8px_rgba(13,148,136,0.8)] transition-all"
              style={{
                background:
                  "linear-gradient(135deg,#14b8a6,#0d9488 50%,#0f766e)",
              }}
            >
              Commencer gratuitement{" "}
              <ArrowRight
                aria-hidden="true"
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
            <Link
              to="/login"
              className="h-12 px-6 rounded-full text-sm font-semibold border border-black/10 bg-white hover:bg-black/[0.03] flex items-center transition-colors"
            >
              Se connecter
            </Link>
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-8">
            {[
              "Client CRM",
              "Export PDF",
              "Paiements et dépenses",
              "Multidevise",
            ].map((f) => (
              <li
                key={f}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4a5f5a]"
              >
                <Check
                  aria-hidden="true"
                  size={14}
                  className="text-[#0d9488]"
                />{" "}
                {f}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Droite : mur de factures défilant (à venir) */}
        <div className="hidden lg:block">
          <InvoiceWall />
        </div>
      </div>
    </section>
  );
}

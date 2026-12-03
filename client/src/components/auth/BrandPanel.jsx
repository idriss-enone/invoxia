import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { DiagonalMarquee } from "./BrandCardMarquee";

const NOISE_DATA_URI =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='3'/></filter><rect width='180' height='180' filter='url(%23n)' opacity='0.9'/></svg>\")";

export function BrandPanel({ headline, subhead }) {
  const reduce = useReducedMotion();

  return (
    <aside
      aria-label="Présentation d'Invoxia"
      className="hidden lg:block flex-1 relative rounded-[28px] overflow-hidden isolate"
    >
      {/* Dégradé de fond vert sombre */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(140deg, #0b2b27 0%, #0f766e 38%, #0c3b36 72%, #071a18 100%)",
        }}
      />
      {/* Halos lumineux animés (désactivés si réduction des animations) */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={
          reduce
            ? undefined
            : {
                x: [0, 40, 0],
                y: [0, 25, 0],
                opacity: [0.45, 0.75, 0.45],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 w-[460px] h-[460px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(13,148,136,0.6) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        animate={
          reduce
            ? undefined
            : {
                x: [0, -30, 0],
                y: [0, -40, 0],
                opacity: [0.4, 0.7, 0.4],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Reflet diagonal */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.07) 50%, transparent 70%)",
          backgroundSize: "200% 200%",
        }}
        animate={
          reduce ? undefined : { backgroundPosition: ["0% 0%", "100% 100%"] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
      {/* Texture grain subtile */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: NOISE_DATA_URI }}
      />
      {/* Diagonal field of scrolling invoice cards (lower-right half) */}
      <DiagonalMarquee />

      {/* Soft inner vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: "inset 0 0 120px 20px rgba(0,0,0,0.35)",
        }}
      />
      {/* Voile de lisibilité : assombrit la zone du texte au-dessus des cartes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,26,24,0.45) 0%, rgba(7,26,24,0.35) 40%, rgba(7,26,24,0) 62%)",
        }}
      />
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col pt-10 xl:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="px-10 xl:px-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/10 backdrop-blur-md">
            <Sparkles size={12} className="text-white/80" aria-hidden="true" />
            <span className="text-[11px] tracking-wide text-white/80 uppercase font-semibold">
              Gestionnaire de Facture IA
            </span>
          </div>
          <h2
            className="font-serif text-[44px] xl:text-[60px] leading-[1.02] text-white mt-8 max-w-[540px]"
            style={{ fontStyle: "italic", fontWeight: 500, letterSpacing: "-0.01em",
                 textShadow: "0 2px 24px rgba(0,0,0,0.35)" }}
          >
            {headline}
          </h2>
          <p
            className="text-white/80 text-base xl:text-xl mt-6 max-w-md leading-relaxed"
            style={{ textShadow: "0 1px 12px rgba(0,0,0,0.4)" }}
          >
            {subhead}
          </p>
        </motion.div>
      </div>
    </aside>
  );
}

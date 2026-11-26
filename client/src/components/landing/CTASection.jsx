import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-section-title"
      className="max-w-[1400px] mx-auto px-5 py-24"
    >
      <div
        className="relative rounded-[36px] px-8 py-24 text-center text-white overflow-hidden shadow-[0_40px_80px_-30px_rgba(15,118,110,0.5)]"
        style={{
          background:
            "linear-gradient(135deg,#0f766e 0%,#0d9488 45%,#115e56 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-28 -right-24 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(94,234,212,0.4),transparent 70%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(20,184,166,0.4),transparent 70%)",
          }}
        />

        {/* Cartes flottantes décoratives sur les bords */}
        <div
          aria-hidden="true"
          className="hidden xl:block absolute left-8 top-0 bottom-0 w-[200px] py-6 pointer-events-none select-none"
        >
          <CtaColumn direction="up" duration={26} />
        </div>
        <div
          aria-hidden="true"
          className="hidden xl:block absolute right-8 top-0 bottom-0 w-[200px] py-6 pointer-events-none select-none"
        >
          <CtaColumn direction="down" duration={30} />
        </div>

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-semibold backdrop-blur-md">
            <Sparkles aria-hidden="true" size={13} /> Soyez payé plus rapidement
          </span>
          <h2
            id="cta-section-title"
            className="font-display text-[clamp(28px,4vw,42px)] font-semibold tracking-tight leading-[1.12] mt-6 max-w-xl mx-auto"
          >
            Envoyez votre première facture en quelques minutes.
          </h2>
          <p className="text-white/85 mt-4 max-w-md mx-auto text-lg">
            Démarrage gratuit. Aucune carte bancaire requise.
          </p>
          <Link
            to="/register"
            className="group inline-flex items-center gap-2 mt-9 h-13 px-8 py-4 rounded-full bg-white text-[#0f766e] text-sm font-bold hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,0.5)] transition-all"
          >
            Créer votre compte{" "}
            <ArrowRight
              aria-hidden="true"
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CtaColumn({ direction, duration }) {
  const reduce = useReducedMotion();

  const cards = [
    <CtaInv key="1" />,
    <CtaPay key="2" />,
    <CtaReceipt key="3" />,
    <CtaRevenue key="4" />,
  ];

  const items = reduce ? cards : [...cards, ...cards];
  const from = direction === "up" ? "0%" : "-50%";
  const to = direction === "up" ? "-50%" : "0%";
  const fade =
    "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)";

  return (
    <div className="h-full" style={{ maskImage: fade, WebkitMaskImage: fade }}>
      <motion.div
        className="flex flex-col gap-3"
        animate={reduce ? { y: 0 } : { y: [from, to] }}
        transition={
          reduce ? { duration: 0 } : { duration, repeat: Infinity, ease: "linear" }
        }
      >
        {items.map((c, i) => (
          <div key={i}>{c}</div>
        ))}
      </motion.div>
    </div>
  );
}

function CtaCard({ children }) {
  return (
    <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-3.5 text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)]">
      {children}
    </div>
  );
}

function CtaInv() {
  return (
    <CtaCard>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-bold tabular-nums text-white/90">
          FAC-0042
        </span>
        <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-white/20">
          Payée
        </span>
      </div>
      <div className="text-[17px] font-bold tabular-nums mt-1">
        770 000 FCFA
      </div>
    </CtaCard>
  );
}

function CtaPay() {
  return (
    <CtaCard>
      <div className="text-[9px] uppercase tracking-wide text-white/60 font-semibold">
        Paiement reçu
      </div>
      <div className="text-[16px] font-bold tabular-nums mt-0.5">
        1 250 000 FCFA
      </div>
    </CtaCard>
  );
}

function CtaReceipt() {
  return (
    <CtaCard>
      <div className="text-[9px] uppercase tracking-wide text-white/60 font-semibold">
        Analysé par l'IA
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-[12px] font-semibold">Adobe Inc.</span>
        <span className="text-[13px] font-bold tabular-nums">35 000 FCFA</span>
      </div>
    </CtaCard>
  );
}

function CtaRevenue() {
  return (
    <CtaCard>
      <div className="text-[9px] uppercase tracking-wide text-white/60 font-semibold">
        Revenus · +12 %
      </div>
      <div className="text-[19px] font-bold tabular-nums mt-0.5">
        18,5 M FCFA
      </div>
    </CtaCard>
  );
}

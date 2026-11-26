import { motion } from "framer-motion";
import { ScanLine, Sparkles, BellRing, PenLine } from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import SectionHead from "./SectionHead";

const TEAL_DARK = "#0f766e";

const AI_FEATURES = [
  {
    icon: ScanLine,
    title: "Scan de reçus",
    desc: "Prenez une photo ou déposez un PDF : l'IA extrait le fournisseur, la date et les lignes d'articles pour pré-remplir votre facture ou dépense.",
  },
  {
    icon: Sparkles,
    title: "Synthèse des revenus",
    desc: "Une analyse en langage clair de votre mois : ce qui progresse, ce qui est en retard et exactement quels clients relancer.",
  },
  {
    icon: BellRing,
    title: "Relances de paiement",
    desc: "Générez des e-mails de rappel amicaux, fermes ou de mise en demeure adaptés au retard de chaque facture.",
  },
  {
    icon: PenLine,
    title: "Rédaction de notes",
    desc: "Rédigez des descriptions de prestations soignées et vos conditions de paiement en un seul clic.",
  },
];

export default function AISection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="ai-section-title"
      className="max-w-[1400px] mx-auto px-5 py-24"
    >
      <SectionHead
        id="ai-section-title"
        eyebrow="Fonctionnalités IA"
        title="Quatre super-pouvoirs IA"
        sub="Propulsé par Google Gemini, intégré directement à votre flux de travail."
      />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
        {AI_FEATURES.map((f, i) => (
          <motion.li
            key={f.title}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reduce ? 0 : 0.5,
              delay: reduce ? 0 : i * 0.08,
            }}
            className="group relative p-6 rounded-[26px] bg-white border border-black/[0.05] shadow-[0_2px_10px_rgba(13,42,37,0.04)] hover:shadow-[0_24px_50px_-24px_rgba(13,42,37,0.28)] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 transition-all duration-300 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(45,212,191,0.18), transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="relative h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-[0_8px_20px_-6px_rgba(13,148,136,0.6)]"
              style={{
                background: `linear-gradient(135deg,#14b8a6,${TEAL_DARK})`,
              }}
            >
              <f.icon size={22} />
            </div>
            <h3 className="text-[15px] font-bold text-gray-900 mt-5">
              {f.title}
            </h3>
            <p className="text-sm text-[#5a6f6a] mt-2 leading-relaxed">
              {f.desc}
            </p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

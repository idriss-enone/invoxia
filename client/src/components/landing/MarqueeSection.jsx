import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const TEAL = "#0d9488";

export default function MarqueeSection() {
  const reduce = useReducedMotion();

  const items = [
    "Neon Postgres",
    "IA Google Gemini",
    "Factures PDF",
    "Scan de reçus",
    "Suivi des paiements",
    "Gestion des dépenses",
    "Analyse du chiffre d'affaires",
    "Multidevise",
  ];

  // Si l'utilisateur préfère réduire les animations : affichage statique centré et propre
  if (reduce) {
    return (
      <section
        aria-label="Technologies et fonctionnalités clés"
        className="border-y border-black/[0.05] bg-[#f5faf9] py-5 px-5"
      >
        <ul className="max-w-[1400px] mx-auto flex flex-wrap justify-center gap-3">
          {items.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.05] text-sm font-medium text-[#4a5f5a] shadow-sm"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: TEAL }}
              />
              {t}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // Affichage normal avec défilement infini
  const doubled = [...items, ...items];

  return (
    <section
      aria-label="Technologies et fonctionnalités clés"
      className="border-y border-black/[0.05] bg-[#f5faf9] py-4 overflow-hidden"
    >
      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((t, i) => {
          const isDuplicate = i >= items.length;
          return (
            <span
              key={i}
              aria-hidden={isDuplicate ? "true" : undefined}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.05] text-sm font-medium text-[#4a5f5a] shadow-sm whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: TEAL }}
              />
              {t}
            </span>
          );
        })}
      </motion.div>
    </section>
  );
}

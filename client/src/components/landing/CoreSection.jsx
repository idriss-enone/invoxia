import { motion } from "framer-motion";
import {
  FileText,
  Users,
  Wallet,
  BarChart3,
  Receipt,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import SectionHead from "./SectionHead";

const CORE = [
  {
    icon: FileText,
    title: "Factures intelligentes",
    desc: "Éditeur ligne par ligne avec calcul automatique des totaux, taxes, remises et export PDF en un clic.",
  },
  {
    icon: Users,
    title: "CRM clients",
    desc: "L'historique de facturation, le solde impayé et le statut des paiements de chaque client en un seul coup d'œil.",
  },
  {
    icon: Wallet,
    title: "Paiements et dépenses",
    desc: "Enregistrez les règlements liés à vos factures et suivez vos dépenses professionnelles dans un journal en temps réel.",
  },
  {
    icon: BarChart3,
    title: "Analyse du chiffre d'affaires",
    desc: "Revenus contre dépenses, suivi des créances échues, meilleurs clients et tableau de bord en direct.",
  },
  {
    icon: Receipt,
    title: "Catalogue réutilisable",
    desc: "Enregistrez vos prestations habituelles et ajoutez-les à n'importe quelle facture d'un simple clic.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurisé par défaut",
    desc: "Authentification JWT, mots de passe chiffrés et données isolées par compte sur Neon.",
  },
];

export default function CoreSection() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="core-section-title"
      className="relative py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#f5faf9] border-y border-black/[0.05]"
      />
      <div className="relative max-w-[1400px] mx-auto px-5">
        <SectionHead
          id="core-section-title"
          eyebrow="Tout ce dont vous avez besoin"
          title="Un espace de facturation complet"
          sub="De la première facture au paiement final — avec chaque chiffre sous contrôle."
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {CORE.map((f, i) => (
            <motion.li
              key={f.title}
              initial={{ opacity: 0, y: reduce ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduce ? 0 : 0.45,
                delay: reduce ? 0 : (i % 3) * 0.08,
              }}
              className="group p-6 rounded-[26px] bg-white border border-black/[0.05] hover:border-[#0d9488]/30 shadow-[0_2px_10px_rgba(13,42,37,0.04)] hover:shadow-[0_20px_44px_-24px_rgba(13,42,37,0.25)] transition-all duration-300"
            >
              <div
                aria-hidden="true"
                className="h-11 w-11 rounded-2xl flex items-center justify-center bg-[#d3f4ec] text-[#0f766e] group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform"
              >
                <f.icon size={20} />
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mt-4 flex items-center gap-1.5">
                {f.title}
                <ArrowUpRight
                  aria-hidden="true"
                  size={15}
                  className="text-gray-300 group-hover:text-[#0d9488] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </h3>
              <p className="text-sm text-[#5a6f6a] mt-2 leading-relaxed">
                {f.desc}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

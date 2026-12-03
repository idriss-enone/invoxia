import { motion } from "framer-motion";
import {
  TrendingUp,
  Sparkles,
  ScanLine,
  Check,
  Clock,
  BellRing,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const TEAL = "#0d9488";
const TEAL_DARK = "#0f766e";
const TEAL_SOFT = "#d3f4ec";

const PILL_STYLES = {
  teal: { background: TEAL_SOFT, color: TEAL_DARK },
  amber: { background: "#fbf1e2", color: "#b45309" },
  rose: { background: "#fde7ea", color: "#be123c" },
};

/**
 * Bandeau horizontal infini de cartes d'aperçu produit.
 */
export function BrandCardMarquee() {
  const reduce = useReducedMotion();
  const CARDS = [
    RevenueCard,
    InvoiceCard,
    OverdueCard,
    ReceiptCard,
    ReminderCard,
    PaidCard,
  ];
  const tilts = [-2, 1.5, -1, 2, -1.5, 1];

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex w-max py-4"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
      >
        {[...CARDS, ...CARDS].map((Card, i) => (
          <div
            key={i}
            className="shrink-0 pr-5"
            style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}
          >
            <Card />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Champ diagonal de cartes défilantes pour le panneau d'authentification —
 * trois rangées défilant horizontalement dans un bloc incliné à -24deg.
 */
export function DiagonalMarquee() {
  const rows = [
    {
      cards: [RevenueCard, InvoiceCard, OverdueCard],
      duration: 44,
      reverse: false,
    },
    {
      cards: [ReceiptCard, ReminderCard, PaidCard],
      duration: 52,
      reverse: true,
    },
    {
      cards: [InvoiceCard, PaidCard, RevenueCard],
      duration: 48,
      reverse: false,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      style={{
        maskImage:
          "radial-gradient(ellipse 80% 75% at 65% 85%, #000 30%, transparent 82%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 75% at 65% 85%, #000 30%, transparent 82%)",
      }}
    >
      <div
        className="absolute bottom-[-8%] right-[-32%] w-[175%]"
        style={{
          transform: "rotate(-24deg)",
          transformOrigin: "bottom right",
        }}
      >
        <div className="flex flex-col gap-5">
          {rows.map((r, i) => (
            <MarqueeRow key={i} {...r} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ cards, duration, reverse }) {
  const reduce = useReducedMotion();
  const tripled = [...cards, ...cards, ...cards];
  const from = reverse ? "-33.333%" : "0%";
  const to = reverse ? "0%" : "-33.333%";

  return (
    <motion.div
      className="flex w-max"
      animate={reduce ? undefined : { x: [from, to] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {tripled.map((Card, i) => (
        <div key={i} className="shrink-0 pr-5">
          <Card />
        </div>
      ))}
    </motion.div>
  );
}

function PreviewCard({ children, width = 300 }) {
  return (
    <div
      className="bg-white rounded-3xl p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]"
      style={{ width }}
    >
      {children}
    </div>
  );
}

function CardLabel({ children }) {
  return (
    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
      {children}
    </div>
  );
}

function CardFooter({ subtitle }) {
  return (
    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
      <span
        className="h-4 w-4 rounded-md shrink-0"
        style={{ background: `linear-gradient(135deg,${TEAL},${TEAL_DARK})` }}
      />
      <span className="text-[11px] font-medium text-gray-700">
        {subtitle || "Invoxia"}
      </span>
    </div>
  );
}

function CardPill({ children, tone = "teal" }) {
  const styles = PILL_STYLES[tone] || PILL_STYLES.teal;

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold"
      style={styles}
    >
      {children}
    </span>
  );
}

/* Carte 1 — Chiffre d'affaires */
export function RevenueCard() {
  return (
    <PreviewCard width={300}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <CardLabel>Chiffre d'affaires</CardLabel>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-[22px] font-bold leading-none text-gray-900 tabular-nums tracking-tight">
              4 850 000 FCFA
            </span>
          </div>
        </div>
        <CardPill>
          <TrendingUp aria-hidden="true" size={10} strokeWidth={2.5} /> +12 %
        </CardPill>
      </div>
      <div className="flex items-end gap-1.5 h-16">
        {[40, 55, 48, 68, 60, 82].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md"
            style={{
              height: `${h}%`,
              background: `linear-gradient(180deg,${TEAL},${TEAL_DARK})`,
              opacity: 0.4 + i * 0.1,
            }}
          />
        ))}
      </div>
      <CardFooter subtitle="6 derniers mois" />
    </PreviewCard>
  );
}

/* Carte 2 — Facture */
export function InvoiceCard() {
  return (
    <PreviewCard width={320}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <CardLabel>Facture</CardLabel>
          <div className="text-[13px] font-semibold text-gray-900 mt-1 tabular-nums">
            FAC-0012
          </div>
        </div>
        <CardPill>Envoyée</CardPill>
      </div>
      <div className="space-y-2">
        {[
          ["Design sprint", "450 000 FCFA"],
          ["Développement · 40h", "640 000 FCFA"],
        ].map(([d, a]) => (
          <div
            key={d}
            className="flex items-center justify-between text-[12px]"
          >
            <span className="text-gray-500">{d}</span>
            <span className="text-gray-900 font-medium tabular-nums">{a}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
        <span className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
          Total
        </span>
        <span
          className="text-[14px] font-semibold tabular-nums"
          style={{ color: TEAL_DARK }}
        >
          1 090 000 FCFA
        </span>
      </div>
      <CardFooter subtitle="Groupe Tech Connect" />
    </PreviewCard>
  );
}

/* Carte 3 — En retard */
export function OverdueCard() {
  const rows = [
    { c: "Brightline Studios", a: "2 461 550 FCFA", d: "8 jours" },
    { c: "Peak Fitness", a: "980 610 FCFA", d: "15 jours" },
  ];
  return (
    <PreviewCard width={320}>
      <div className="flex items-start justify-between mb-3">
        <CardLabel>En retard</CardLabel>
        <CardPill tone="rose">
          <Clock aria-hidden="true" size={10} strokeWidth={2.5} /> 2 ouvertes
        </CardPill>
      </div>
      <div className="space-y-3 py-1">
        {rows.map((r) => (
          <div key={r.c} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-gray-900 truncate">
                {r.c}
              </div>
              <div className="text-[10.5px] text-gray-400">
                En retard de {r.d}
              </div>
            </div>
            <span className="text-[13px] font-semibold text-gray-900 tabular-nums shrink-0">
              {r.a}
            </span>
          </div>
        ))}
      </div>
      <CardFooter subtitle="Nécessite un suivi" />
    </PreviewCard>
  );
}

/* Carte 4 — Scan IA de reçu */
export function ReceiptCard() {
  return (
    <PreviewCard width={300}>
      <div className="flex items-start justify-between mb-3">
        <CardLabel>Scan IA de reçu</CardLabel>
        <CardPill>
          <ScanLine aria-hidden="true" size={10} strokeWidth={2.5} /> Analysé
        </CardPill>
      </div>
      <div className="rounded-2xl p-3" style={{ background: TEAL_SOFT }}>
        <div
          className="text-[9px] uppercase tracking-wide font-semibold mb-1"
          style={{ color: TEAL_DARK }}
        >
          Données extraites
        </div>
        <div className="text-[13px] font-medium text-gray-900">Adobe Inc.</div>
        <div className="flex items-center justify-between text-[12px] text-gray-600 mt-1">
          <span>Creative Cloud ×1</span>
          <span className="tabular-nums font-bold text-gray-900">
            35 000 FCFA
          </span>
        </div>
      </div>
      <CardFooter subtitle="Image → facture" />
    </PreviewCard>
  );
}

/* Carte 5 — Relance de paiement IA */
export function ReminderCard() {
  return (
    <PreviewCard width={320}>
      <div className="flex items-start justify-between mb-3">
        <CardLabel>Relance IA</CardLabel>
        <CardPill>
          <Sparkles aria-hidden="true" size={10} strokeWidth={2.5} /> Rédigée
        </CardPill>
      </div>
      <div className="rounded-2xl bg-gray-50 border border-gray-100 p-3">
        <div className="flex items-center gap-2 mb-1">
          <BellRing aria-hidden="true" size={12} style={{ color: TEAL_DARK }} />
          <span className="text-[12px] font-semibold text-gray-900">
            Rappel amical
          </span>
        </div>
        <p className="text-[10.5px] text-gray-500 leading-snug">
          « Bonjour Idriss — petit rappel pour la facture FAC-0006 de 350 000
          FCFA arrivée à échéance la semaine dernière… »
        </p>
      </div>
      <CardFooter subtitle="Envoi en un clic" />
    </PreviewCard>
  );
}
/* Carte 6 — Facture payée */
export function PaidCard() {
  return (
    <PreviewCard width={300}>
      <div className="flex items-start justify-between mb-3">
        <CardLabel>Payé ce mois-ci</CardLabel>
        <CardPill>
          <Check aria-hidden="true" size={10} strokeWidth={2.5} /> En bonne voie
        </CardPill>
      </div>
      <div className="rounded-2xl bg-gray-50 border border-gray-100 p-3">
        <div className="text-[19px] font-bold text-gray-900 tabular-nums leading-tight">
          950 000 FCFA
        </div>
        <div className="flex items-center gap-1 mt-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="h-2 flex-1 rounded-full"
              style={{ background: i < 6 ? TEAL : "#E5E7EB" }}
            />
          ))}
        </div>
      </div>
      <CardFooter subtitle="6 factures payées sur 8" />
    </PreviewCard>
  );
}

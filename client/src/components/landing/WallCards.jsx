import {
  TrendingUp,
  ScanLine,
  CheckCircle2,
  Sparkles,
  BellRing,
  Check,
  Wallet,
  Receipt,
} from "lucide-react";
import { cn } from "@/lib/cn.js";

const TEAL = "#0d9488";
const TEAL_DARK = "#0f766e";
const TEAL_SOFT = "#d3f4ec";

const PILL_STYLES = {
  teal: { background: TEAL_SOFT, color: TEAL_DARK },
  amber: { background: "#fbf1e2", color: "#b45309" },
  rose: { background: "#fde7ea", color: "#be123c" },
};

function WallCard({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-[22px] bg-white border border-black/[0.04] shadow-[0_24px_50px_-28px_rgba(13,42,37,0.45)] p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardLabel({ children }) {
  return (
    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
      {children}
    </div>
  );
}

export function CardFooter({ subtitle }) {
  return (
    <div className="mt-3.5 pt-3 border-t border-gray-100 flex items-center gap-2">
      <span
        className="h-4 w-4 rounded-[5px]"
        style={{ background: `linear-gradient(135deg,${TEAL},${TEAL_DARK})` }}
      />
      <span className="text-[11px] font-medium text-gray-600">
        {subtitle || "Invoxia"}
      </span>
    </div>
  );
}

export function CardPill({ children, tone = "teal" }) {
  const styles = PILL_STYLES[tone] || PILL_STYLES.teal;

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
      style={styles}
    >
      {children}
    </span>
  );
}

export function InvoiceCard() {
  return (
    <WallCard>
      <div className="flex items-start justify-between mb-3">
        <div>
          <CardLabel>Facture</CardLabel>
          <div className="text-[15px] font-bold text-gray-900 mt-1 tabular-nums">
            FAC-0042
          </div>
        </div>
        <CardPill>Envoyée</CardPill>
      </div>
      {[
        ["Sprint design", "450 000 FCFA"],
        ["Développement · 24h", "530 000 FCFA"],
      ].map(([d, a]) => (
        <div
          key={d}
          className="flex items-center justify-between text-[12px] py-0.5"
        >
          <span className="text-gray-500">{d}</span>
          <span className="text-gray-900 font-semibold tabular-nums">{a}</span>
        </div>
      ))}
      <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-gray-100">
        <span className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">
          Total
        </span>
        <span
          className="text-[17px] font-bold tabular-nums"
          style={{ color: TEAL_DARK }}
        >
          770 000 FCFA
        </span>
      </div>
      <CardFooter subtitle="Groupe Tech Connect" />
    </WallCard>
  );
}

export function RevenueCard() {
  return (
    <WallCard>
      <div className="flex items-start justify-between mb-3">
        <div>
          <CardLabel>Chiffre d'affaires</CardLabel>
          <div className="text-[26px] font-bold text-gray-900 mt-1 tabular-nums">
            18 500 000 FCFA
          </div>
        </div>
        <CardPill>
          <TrendingUp aria-hidden="true" size={10} strokeWidth={2.5} /> +12%
        </CardPill>
      </div>
      <div className="flex items-end gap-1.5 h-12">
        {[42, 58, 50, 72, 63, 88].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md"
            style={{
              height: `${h}%`,
              background: `linear-gradient(180deg,#2dd4bf,${TEAL_DARK})`,
              opacity: 0.45 + i * 0.09,
            }}
          />
        ))}
      </div>
      <CardFooter subtitle="6 derniers mois" />
    </WallCard>
  );
}

export function ReceiptCard() {
  return (
    <WallCard>
      <div className="flex items-start justify-between mb-2.5">
        <CardLabel>Scan IA de reçu</CardLabel>
        <CardPill>
          <ScanLine aria-hidden="true" size={10} strokeWidth={2.5} /> Analysé
        </CardPill>
      </div>
      <div className="rounded-xl p-3" style={{ background: "#d3f4ec" }}>
        <div
          className="text-[9px] uppercase tracking-wide font-semibold mb-1"
          style={{ color: TEAL_DARK }}
        >
          Données extraites
        </div>
        <div className="text-[13px] font-semibold text-gray-900">
          Adobe Inc.
        </div>
        <div className="flex items-center justify-between text-[12px] text-gray-600 mt-1">
          <span>Creative Cloud ×1</span>
          <span className="tabular-nums font-bold text-gray-900">
            35 000 FCFA
          </span>
        </div>
      </div>
      <CardFooter subtitle="Image → facture" />
    </WallCard>
  );
}

export function PaymentCard() {
  return (
    <WallCard>
      <div className="flex items-center gap-2.5">
        <div
          className="h-9 w-9 rounded-xl flex items-center justify-center"
          style={{ background: "#dcfce7" }}
        >
          <CheckCircle2
            aria-hidden="true"
            size={17}
            className="text-emerald-600"
          />
        </div>
        <div>
          <CardLabel>Paiement reçu</CardLabel>
          <div className="text-[17px] font-bold text-gray-900 tabular-nums">
            1 250 000 FCFA
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] text-gray-500 mt-3">
        <span>FAC-0038 · Harbor & Co.</span>
        <span>Virement bancaire</span>
      </div>
    </WallCard>
  );
}

export function ReminderCard() {
  return (
    <WallCard>
      <div className="flex items-start justify-between mb-2.5">
        <CardLabel>Relance IA</CardLabel>
        <CardPill>
          <Sparkles aria-hidden="true" size={10} strokeWidth={2.5} /> Rédigée
        </CardPill>
      </div>
      <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <BellRing aria-hidden="true" size={12} style={{ color: TEAL_DARK }} />
          <span className="text-[12px] font-semibold text-gray-900">
            Rappel amical
          </span>
        </div>
        <p className="text-[11.5px] text-gray-500 leading-snug">
          « Bonjour Idriss — petit rappel concernant la facture FAC-0021 de 350
          000 FCFA arrivée à échéance la semaine dernière… »
        </p>
      </div>
      <CardFooter subtitle="Envoi en un clic" />
    </WallCard>
  );
}

export function PaidCard() {
  return (
    <WallCard>
      <div className="flex items-start justify-between mb-3">
        <CardLabel>Encaissé ce mois</CardLabel>
        <CardPill>
          <Check aria-hidden="true" size={10} strokeWidth={3} /> En bonne voie
        </CardPill>
      </div>
      <div className="text-[24px] font-bold text-gray-900 tabular-nums">
        4 850 000 FCFA
      </div>
      <div className="flex items-center gap-1 mt-2.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="h-2 flex-1 rounded-full"
            style={{ background: i < 6 ? TEAL : "#e5e7eb" }}
          />
        ))}
      </div>
      <CardFooter subtitle="6 factures payées sur 8" />
    </WallCard>
  );
}

export function ClientCard() {
  return (
    <WallCard>
      <div className="flex items-center gap-2.5 mb-3">
        <div
          className="h-9 w-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
          style={{ background: `linear-gradient(135deg,${TEAL},${TEAL_DARK})` }}
        >
          B
        </div>
        <div>
          <div className="text-[13px] font-semibold text-gray-900">
            Studio Brightline
          </div>
          <div className="text-[11px] text-gray-400">Douala, Cameroun</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className="text-[9px] uppercase tracking-wide text-gray-400 font-semibold">
            Facturé
          </div>
          <div className="text-[13px] font-bold text-gray-900 tabular-nums">
            2,4 M FCFA
          </div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wide text-gray-400 font-semibold">
            En attente
          </div>
          <div
            className="text-[13px] font-bold tabular-nums"
            style={{ color: "#b45309" }}
          >
            450 k FCFA
          </div>
        </div>
      </div>
    </WallCard>
  );
}

export function StatCard2() {
  return (
    <WallCard>
      <div className="flex items-center gap-2.5">
        <div
          className="h-9 w-9 rounded-xl flex items-center justify-center"
          style={{ background: "#d3f4ec" }}
        >
          <Wallet aria-hidden="true" size={16} style={{ color: TEAL_DARK }} />
        </div>
        <div>
          <CardLabel>Impayés en cours</CardLabel>
          <div className="text-[17px] font-bold text-gray-900 tabular-nums">
            3 450 000 FCFA
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] mt-3">
        <span className="text-gray-500">12 factures ouvertes</span>
        <CardPill tone="rose">3 en retard</CardPill>
      </div>
    </WallCard>
  );
}

export function ExpenseCard() {
  return (
    <WallCard>
      <div className="flex items-center gap-2.5">
        <div
          className="h-9 w-9 rounded-xl flex items-center justify-center"
          style={{ background: "#fbf1e2" }}
        >
          <Receipt aria-hidden="true" size={16} style={{ color: "#b45309" }} />
        </div>
        <div>
          <CardLabel>Dépense</CardLabel>
          <div className="text-[14px] font-bold text-gray-900">
            AWS · Hébergement
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[12px] mt-3">
        <span className="text-gray-500">Juil. 2026 · carte ****3140</span>
        <span className="tabular-nums font-bold text-gray-900">
          85 000 FCFA
        </span>
      </div>
    </WallCard>
  );
}

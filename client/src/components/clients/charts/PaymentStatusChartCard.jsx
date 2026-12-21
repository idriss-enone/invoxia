import { Receipt, TrendingUp } from "lucide-react";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardTitle } from "@/components/ui/Card";
import { formatMoney } from "@/lib/utils";

export default function PaymentStatusChartCard({ insights = {} }) {
  const {
    breakdown = [],
    avgInvoice = 0,
    largest = 0,
    paidRate = 0,
  } = insights;
  const hasData = breakdown.length > 0;

  return (
    <Card padding="lg" className="h-full">
      <CardTitle className="mb-4">État des paiements</CardTitle>
      {hasData ? (
        <figure className="m-0 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4">
          <div className="relative h-[120px] w-[120px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={38}
                  outerRadius={56}
                  paddingAngle={2}
                  stroke="none"
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "var(--ink)",
                  }}
                  formatter={(v, n) => [formatMoney(v), n]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            >
              <span className="text-lg font-display font-semibold tabular text-ink">
                {paidRate}%
              </span>
              <span className="text-[10px] text-ink-muted">payé</span>
            </div>
          </div>

          <ul className="w-full flex-1 min-w-0 space-y-2">
            {breakdown.map((s) => (
              <li key={s.name} className="flex items-center gap-2 text-sm">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ background: s.fill || s.color }}
                />
                <span className="text-ink-muted shrink-0">{s.name}</span>
                <span
                  className="tabular font-medium text-ink ml-auto truncate"
                  title={formatMoney(s.value)}
                >
                  {formatMoney(s.value)}
                </span>
              </li>
            ))}
          </ul>

          <figcaption className="sr-only">
            Répartition des paiements du client : {paidRate} % payé.
          </figcaption>
        </figure>
      ) : (
        <div className="py-6 text-center text-sm text-ink-muted">
          Aucune facture émise.
        </div>
      )}

      <dl className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-border">
        <Metric
          icon={Receipt}
          label="Facture moyenne"
          value={formatMoney(avgInvoice)}
        />
        <Metric
          icon={TrendingUp}
          label="Montant maximal"
          value={formatMoney(largest)}
        />
      </dl>
    </Card>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div
        aria-hidden="true"
        className="h-8 w-8 rounded-xl bg-accent-soft text-accent-strong flex items-center justify-center shrink-0"
      >
        <Icon size={14} />
      </div>
      <div className="min-w-0">
        <dt className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold truncate">
          {label}
        </dt>
        <dd
          className="text-sm font-semibold text-ink tabular truncate"
          title={String(value)}
        >
          {value}
        </dd>
      </div>
    </div>
  );
}

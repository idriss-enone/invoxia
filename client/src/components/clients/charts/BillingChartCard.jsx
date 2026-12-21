import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card, CardTitle } from "@/components/ui/Card";
import { formatMoney } from "@/lib/utils";

function formatYAxisTick(value) {
  if (value >= 1_000_000) return `${value / 1_000_000}M`;
  if (value >= 1_000) return `${value / 1_000}k`;
  return value;
}

export default function BillingChartCard({ insights = {} }) {
  const { monthly = [], hasMonthly = false } = insights;

  return (
    <Card padding="lg" className="h-full">
      <CardTitle className="mb-4">Facturation dans le temps</CardTitle>
      {hasMonthly ? (
        <figure className="m-0">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={monthly}
              margin={{ top: 6, right: 4, bottom: 0, left: -12 }}
            >
              <defs>
                <linearGradient id="clientBillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-hero-2)" />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
                tickFormatter={formatYAxisTick}
              />
              <Tooltip
                cursor={{ fill: "var(--surface-2)" }}
                contentStyle={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  fontSize: 12,
                  color: "var(--ink)",
                }}
                formatter={(v) => [formatMoney(v), "Facturé"]}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
                fill="url(#clientBillGrad)"
              />
            </BarChart>
          </ResponsiveContainer>
          <figcaption className="sr-only">
            Graphique en barres représentant l'évolution de la facturation au cours des 6 derniers mois.
          </figcaption>
        </figure>
      ) : (
        <div className="h-[200px] flex items-center justify-center text-sm text-ink-muted">
          Aucune activité de facturation au cours des 6 derniers mois.
        </div>
      )}
    </Card>
  );
}

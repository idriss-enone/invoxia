import { Card } from "@/components/ui/Card";

export function MiniStat({ label, value, warn = false }) {
  return (
    <Card padding="md">
      <dt className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
        {label}
      </dt>
      <dd
        className={`mt-1.5 text-xl font-semibold tabular ${
          warn ? "text-warning" : "text-ink"
        }`}
      >
        {value}
      </dd>
    </Card>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatMoney } from "@/lib/utils";

export function ClientList({ clients = [] }) {
  return (
    <ul
      aria-label="Liste des clients"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {clients.map((client) => {
        const totalBilled = client.totalBilled ?? client.total_billed ?? 0;
        const outstanding = client.outstanding ?? 0;

        return (
          <li key={client.id}>
            <Card
              padding="lg"
              className="relative h-full flex flex-col justify-between group transition-all hover:border-border-strong focus-within:ring-2 focus-within:ring-accent"
            >
              <div className="flex items-start gap-3">
                <div
                  aria-hidden="true"
                  className="h-11 w-11 rounded-full bg-accent-soft text-accent-strong flex items-center justify-center font-semibold shrink-0"
                >
                  {client.name?.[0]?.toUpperCase() || "?"}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-ink truncate group-hover:text-accent-strong transition-colors">
                    <Link
                      to={`/clients/${client.id}`}
                      className="focus:outline-none after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {client.name}
                    </Link>
                  </h2>
                  <p className="text-xs text-ink-muted truncate mt-0.5">
                    {client.company || client.email || "—"}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="text-ink-muted opacity-60 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity shrink-0 mt-1"
                />
              </div>

              <dl className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-border">
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
                    Total facturé
                  </dt>
                  <dd className="text-sm font-semibold text-ink tabular mt-0.5">
                    {formatMoney(totalBilled)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
                    Reste à payer
                  </dt>
                  <dd
                    className={`text-sm font-semibold tabular mt-0.5 ${
                      outstanding > 0 ? "text-warning" : "text-ink"
                    }`}
                  >
                    {formatMoney(outstanding)}
                  </dd>
                </div>
              </dl>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

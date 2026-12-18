import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}) {
  return (
    <Card
      className={cn(
        "flex flex-col items-center text-center py-10 px-4 sm:py-12 sm:px-6",
        className
      )}
    >
      {Icon && (
        <div
          aria-hidden="true"
          className="h-14 w-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)] flex items-center justify-center mb-3 shrink-0"
        >
          <Icon size={22} />
        </div>
      )}
      <h2 className="font-display text-lg font-semibold tracking-tight text-[var(--ink)]">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5 w-full sm:w-auto">{action}</div>}
    </Card>
  );
}

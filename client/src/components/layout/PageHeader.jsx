import { cn } from "@/lib/cn";

export function PageHeader({ title, description, actions, className }) {
  return (
    <header
      className={cn(
        "flex flex-col items-start gap-4 mb-6 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)]">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[var(--ink-muted)] mt-1 max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          {actions}
        </div>
      )}
    </header>
  );
}

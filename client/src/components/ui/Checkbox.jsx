import { useId } from "react";
import { cn } from "@/lib/cn";

export default function Checkbox({
  id,
  label,
  helperText,
  disabled = false,
  required = false,
  error,
  className,
  ...props
}) {
  const generatedId = useId();
  const checkboxId = id || generatedId;

  const helperId = helperText ? `${checkboxId}-helper` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy =
    [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-1">
      <div className="flex items-start gap-3">
        <input
          id={checkboxId}
          type="checkbox"
          disabled={disabled}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={cn(
            "mt-0.5 h-4 w-4 cursor-pointer rounded accent-[var(--accent)] transition-colors",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "ring-2 ring-[var(--danger)]/50",
            className,
          )}
          {...props}
        />
        {label && (
          <label
            htmlFor={checkboxId}
            className={cn(
              "cursor-pointer text-sm text-[var(--ink-muted)] leading-snug",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            {label}
            {required && (
              <span className="ml-0.5 text-[var(--danger)]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
      </div>

      {helperText && (
        <p id={helperId} className="ml-7 text-xs text-[var(--ink-muted)]/80">
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="ml-7 text-xs font-medium text-[var(--danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

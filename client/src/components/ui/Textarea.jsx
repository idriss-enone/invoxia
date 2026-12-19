import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field from "@/components/ui/Field";

export const Textarea = forwardRef(
  (
    {
      id,
      label,
      required = false,
      optional = false,
      hint,
      error,
      className = "",
      rows = 4,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const fieldId = id || autoId;
    const isInvalid = Boolean(error);
    const hintId = hint ? `${fieldId}-hint` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    // Associe le hint ET l'erreur s'ils sont tous les deux présents
    const ariaDescribedBy =
      [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="mb-4">
        {label && (
          <Field
            htmlFor={fieldId}
            hintId={hintId}
            required={required}
            optional={optional}
            hint={hint}
            isInvalid={isInvalid}
          >
            {label}
          </Field>
        )}

        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={isInvalid}
          aria-describedby={ariaDescribedBy}
          className={cn(
            "w-full rounded-2xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted resize-y transition-colors",
            "focus:outline-none focus:ring-2",
            isInvalid
              ? "border-danger focus:border-danger focus:ring-danger/15"
              : "border-border focus:border-accent focus:ring-accent/15",
            className,
          )}
          {...rest}
        />

        {error && (
          <p
            id={errorId}
            role="alert"
            className="mt-1.5 text-xs font-medium text-danger"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

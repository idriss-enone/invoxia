import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import FormField from "@/components/ui/FormField";

const Input = forwardRef(
  (
    {
      id,
      label,
      extra,
      help,
      required = false,
      type = "text",
      error,
      icon: Icon,
      className,
      rightSlot,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const fieldId = id || generatedId;

    const ariaDescribedBy =
      [
        describedBy,
        help ? `${fieldId}-help` : null,
        error ? `${fieldId}-error` : null,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const inputElement = (
      <input
        ref={ref}
        id={fieldId}
        type={type}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={ariaDescribedBy}
        className={cn(
          "w-full rounded-xl border bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--ink)] transition-colors",
          "placeholder:text-[var(--ink-muted)]/60",
          "focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20",
          "disabled:cursor-not-allowed disabled:opacity-60",
          Icon && "pl-10",
          error
            ? "border-[var(--danger)] bg-[var(--danger)]/5 focus:border-[var(--danger)] focus:ring-[var(--danger)]/20"
            : "border-[var(--border)]",
          className,
        )}
        {...props}
      />
    );

    const hasWrapper = Icon || rightSlot;

    return (
      <FormField
        id={fieldId}
        label={label}
        extra={extra}
        help={help}
        required={required}
        error={error}
      >
        {hasWrapper ? (
          <div className="relative">
            {Icon && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]"
              >
                <Icon size={18} />
              </span>
            )}
            {inputElement}
            {rightSlot}
          </div>
        ) : (
          inputElement
        )}
      </FormField>
    );
  },
);

Input.displayName = "Input";

export default Input;

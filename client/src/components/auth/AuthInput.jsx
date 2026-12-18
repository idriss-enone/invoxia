import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field from "@/components/ui/Field";

const AuthInput = forwardRef(
  (
    {
      id,
      label,
      labelHint,
      helperText,
      required = false,
      optional = false,
      type = "text",
      error,
      icon: Icon,
      rightSlot,
      className,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const fieldId = id || generatedId;
    const isInvalid = Boolean(error);

    const hintId = labelHint ? `${fieldId}-hint` : undefined;
    const helperId = helperText ? `${fieldId}-helper` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    const ariaDescribedBy =
      [describedBy, hintId, helperId, errorId].filter(Boolean).join(" ") ||
      undefined;

    const inputElement = (
      <input
        ref={ref}
        id={fieldId}
        type={type}
        required={required}
        aria-invalid={isInvalid || undefined}
        aria-describedby={ariaDescribedBy}
        className={cn(
          "w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base text-ink transition-colors",
          "placeholder:text-ink-muted/60",
          "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
          "disabled:cursor-not-allowed disabled:opacity-60",
          Icon && "pl-10",
          rightSlot && "pr-11",
          isInvalid
            ? "border-danger bg-danger/5 focus:border-danger focus:ring-danger/20"
            : "border-border",
          className,
        )}
        {...props}
      />
    );

    return (
      <div>
        {label && (
          <Field
            htmlFor={fieldId}
            hintId={hintId}
            hint={labelHint}
            required={required}
            optional={optional}
            isInvalid={isInvalid}
          >
            {label}
          </Field>
        )}

        {Icon || rightSlot ? (
          <div className="relative">
            {Icon && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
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

        {helperText && !error && (
          <p id={helperId} className="mt-1.5 text-xs text-ink-muted">
            {helperText}
          </p>
        )}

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

AuthInput.displayName = "AuthInput";

export default AuthInput;

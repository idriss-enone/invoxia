import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field from "@/components/ui/Field";

export const Input = forwardRef(
  (
    {
      id,
      label,
      labelHint,
      helperText,
      error,
      type = "text",
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      required = false,
      optional = false,
      className = "",
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const fieldId = id || autoId;
    const isInvalid = Boolean(error);

    const hintId = labelHint ? `${fieldId}-hint` : undefined;
    const helperId = helperText ? `${fieldId}-helper` : undefined;
    const errorId = error ? `${fieldId}-error` : undefined;

    const ariaDescribedBy =
      [hintId, helperId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="w-full mb-4">
        {label && (
          <Field
            htmlFor={fieldId}
            hintId={hintId}
            required={required}
            optional={optional}
            hint={labelHint}
            isInvalid={isInvalid}
          >
            {label}
          </Field>
        )}

        <div className="relative">
          {LeftIcon && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
            >
              <LeftIcon size={18} />
            </span>
          )}

          <input
            ref={ref}
            id={fieldId}
            type={type}
            aria-invalid={isInvalid}
            aria-describedby={ariaDescribedBy}
            className={cn(
              "w-full h-10 rounded-full border bg-surface px-4 text-sm text-ink placeholder:text-ink-muted",
              "outline-none transition-colors focus:ring-2 disabled:opacity-50",
              isInvalid
                ? "border-danger focus:border-danger focus:ring-danger/15"
                : "border-border focus:border-accent focus:ring-accent/15",
              LeftIcon && "pl-10",
              RightIcon && "pr-10",
              className,
            )}
            {...rest}
          />

          {RightIcon && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
            >
              <RightIcon size={18} />
            </span>
          )}
        </div>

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

Input.displayName = "Input";




export const SearchInput = forwardRef(
  ({ className, leftIcon, rightSlot, type = "search", ...props }, ref) => (
    <div
      className={cn(
        "group flex items-center gap-3 h-11 rounded-full bg-[var(--surface)] border border-[var(--border)] pl-5 pr-2 shadow-card transition-shadow hover:shadow-hover focus-within:ring-2 focus-within:ring-[var(--accent)]/20",
        className,
      )}
    >
      {leftIcon && (
        <span aria-hidden="true" className="text-[var(--ink-muted)] shrink-0">
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        type={type}
        className="min-w-0 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] outline-none [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {rightSlot}
    </div>
  ),
);
SearchInput.displayName = "SearchInput";

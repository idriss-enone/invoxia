import { useId } from "react";

export default function FormField({
  id,
  label,
  extra,
  required = false,
  help,
  error,
  children,
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      {(label || extra) && (
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={fieldId}
              className="text-sm font-semibold text-[var(--ink)]"
            >
              {label}
              {required && (
                <span
                  className="ml-0.5 text-[var(--danger)]"
                  aria-hidden="true"
                >
                  *
                </span>
              )}
            </label>
          )}
          {extra}
        </div>
      )}

      <div>
        {children}
        {help && (
          <p
            id={`${fieldId}-help`}
            className="text-xs text-[var(--ink-muted)] mt-1.5"
          >
            {help}
          </p>
        )}
      </div>

      {error && (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="text-xs font-medium text-[var(--danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

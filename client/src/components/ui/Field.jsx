import { cn } from "@/lib/cn";

export default function Field({
  htmlFor,
  hintId,
  children,
  required = false,
  optional = false,
  hint,
  isInvalid = false,
  className = "",
  ...rest
}) {
  return (
    <div className={cn("mb-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "block text-sm font-medium cursor-pointer",
          isInvalid ? "text-danger" : "text-ink"
        )}
        {...rest}
      >
        {children}
        {required && (
          <span className="text-danger ml-1" aria-hidden="true">*</span>
        )}
        {optional && (
          <span className="text-ink-muted font-normal ml-1">(optionnel)</span>
        )}
      </label>

      {hint && (
        <p id={hintId} className="mt-1 text-xs font-normal text-ink-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

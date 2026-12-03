import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import Input from "./Input";

const PasswordInput = forwardRef(
  (
    {
      id,
      label,
      extra,
      helperText,
      error,
      required = false,
      disabled = false,
      className,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <Input
        ref={ref}
        id={inputId}
        label={label}
        extra={extra}
        help={helperText}
        type={showPassword ? "text" : "password"}
        error={error}
        required={required}
        disabled={disabled}
        icon={Lock}
        className={cn("pr-12", className)}
        rightSlot={
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            disabled={disabled}
            aria-pressed={showPassword}
            aria-label={`${showPassword ? "Masquer" : "Afficher"} le mot de passe`}
            aria-controls={inputId}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 transition-colors disabled:cursor-not-allowed disabled:opacity-60",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
              error
                ? "text-[var(--danger)] hover:bg-[var(--danger)]/5 focus-visible:border-[var(--danger)] focus-visible:ring-[var(--danger)]/20"
                : "text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] focus-visible:ring-[var(--accent)]/20",
            )}
          >
            {showPassword ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        }
        {...props}
      />
    );
  },
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;

import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import AuthInput from "./AuthInput";

const PasswordInput = forwardRef(
  (
    {
      id,
      label,
      labelHint,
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
      <AuthInput
        ref={ref}
        id={inputId}
        label={label}
        labelHint={labelHint}
        helperText={helperText}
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
              "absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
              error
                ? "text-danger hover:bg-danger/5 focus-visible:ring-danger/20"
                : "text-ink-muted hover:bg-surface-2 hover:text-ink focus-visible:ring-accent/20",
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

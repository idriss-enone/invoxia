import { forwardRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import Spinner from "./Spinner";

const VARIANTS = {
  primary:
    "text-white shadow-[0_8px_24px_-8px_rgba(13,148,136,0.55)] hover:shadow-[0_12px_28px_-8px_rgba(13,148,136,0.7)]",
  secondary: "bg-[var(--surface-2)] hover:bg-black/[0.06] text-[var(--ink)]",
  ghost:
    "bg-transparent text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
  danger: "bg-[var(--danger)] text-white shadow-sm hover:opacity-90",
  outline:
    "border border-[var(--border)] bg-[var(--surface)] hover:bg-black/[0.03] text-[var(--ink)]",
   dashed:
    "border border-dashed border-[var(--accent)]/40 bg-[var(--accent-soft)]/40 text-[var(--accent-strong)] hover:bg-[var(--accent-soft)]",
};

const SIZES = {
  sm: "h-9 px-4 rounded-xl text-sm gap-1.5",
  md: "h-10 px-5 rounded-xl text-sm gap-2",
  lg: "h-12 px-6 rounded-2xl text-[15px] gap-2",
};

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      type = "button",
      fullWidth = false,
      loading = false,
      disabled = false,
      className = "",
      style,
      ...props
    },
    ref,
  ) => {
    const reduce = useReducedMotion();
    const isDisabled = disabled || loading;

    const primaryGradient =
      variant === "primary"
        ? {
            background:
              "linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)",
            ...style,
          }
        : style;

    return (
      <motion.button
        ref={ref}
        type={type}
        whileTap={isDisabled || reduce ? undefined : { scale: 0.985 }}
        disabled={isDisabled}
        aria-busy={loading ? "true" : undefined}
        className={cn(
          "relative inline-flex items-center justify-center font-semibold overflow-hidden cursor-pointer transition-all duration-200",
          "disabled:cursor-not-allowed disabled:opacity-55",
          VARIANTS[variant],
          SIZES[size],
          fullWidth && "w-full",
          className,
        )}
        style={primaryGradient}
        {...props}
      >
        {variant === "primary" && (
          <span
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 50%)",
            }}
          />
        )}

        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {loading && (
            <Spinner
              size="sm"
              tone={
                variant === "primary" || variant === "danger"
                  ? "light"
                  : "default"
              }
            />
          )}
          {children}
        </span>
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export default Button;

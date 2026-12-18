import { forwardRef } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

const Button = forwardRef(
  (
    {
      children,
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

    return (
      <motion.button
        ref={ref}
        type={type}
        whileTap={isDisabled || reduce ? undefined : { scale: 0.985 }}
        disabled={isDisabled}
        aria-busy={loading ? "true" : undefined}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap overflow-hidden transition-all duration-200 cursor-pointer",
          "h-12 px-6 rounded-2xl text-[15px] text-white",
          "shadow-[0_8px_24px_-8px_rgba(13,148,136,0.55)] hover:shadow-[0_12px_28px_-8px_rgba(13,148,136,0.7)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
          "disabled:cursor-not-allowed disabled:opacity-55",
          fullWidth && "w-full",
          className,
        )}
        style={{
          background:
            "linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0f766e 100%)",
          ...style,
        }}
        {...props}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 50%)",
          }}
        />

        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.button>
    );
  },
);

Button.displayName = "Button";

export default Button;

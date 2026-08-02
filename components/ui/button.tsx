"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/haptics";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#3b82f6_0%,#2563eb_50%,#1d4ed8_100%)] " +
    "shadow-[0_1px_0_0_rgba(255,255,255,0.25)_inset,0_10px_30px_-10px_rgba(59,130,246,0.85)] " +
    "ring-1 ring-brand-400/50",
  secondary:
    "glass-strong text-ink-50 shadow-tile hover:border-brand-300/35",
  ghost:
    "text-ink-200 bg-white/4 ring-1 ring-white/10 hover:bg-white/8 hover:text-white",
};

const SIZES: Record<Size, string> = {
  // min-h keeps every button past the 44pt touch floor even when text is short.
  md: "min-h-[48px] px-5 py-3 text-[15px] gap-2",
  lg: "min-h-[56px] px-7 py-4 text-base gap-2.5",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  // framer-motion widens `children` to allow MotionValue; narrow it back so
  // callers get ordinary ReactNode checking.
  children?: React.ReactNode;
} & Omit<HTMLMotionProps<"button">, "ref" | "children">;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = "primary", size = "md", children, onClick, disabled, ...props },
    ref
  ) {
    return (
      <motion.button
        ref={ref}
        type="button"
        disabled={disabled}
        // Scale-only press feedback: transform never reflows its neighbours.
        whileTap={disabled ? undefined : { scale: 0.965 }}
        transition={{ type: "spring", stiffness: 520, damping: 30 }}
        onClick={(event) => {
          if (!disabled) haptic("tap");
          onClick?.(event);
        }}
        className={cn(
          "group relative inline-flex select-none items-center justify-center overflow-hidden",
          "rounded-pill font-semibold tracking-tight",
          "transition-[box-shadow,background-color,border-color,color] duration-200 ease-out",
          "disabled:pointer-events-none disabled:opacity-45",
          VARIANTS[variant],
          SIZES[size],
          className
        )}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-[inherit]">
          {children}
        </span>
      </motion.button>
    );
  }
);

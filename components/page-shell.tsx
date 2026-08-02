"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/haptics";

/**
 * Shared page frame.
 *
 * Every route gets the same horizontal rhythm, the same safe-area clearance
 * and the same enter transition, so navigation feels like one app rather than
 * three separate pages.
 */
export function PageShell({
  children,
  className,
  /** Renders the sticky back bar. Omit on the home screen. */
  back,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  back?: { href: string; label: string };
  wide?: boolean;
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative z-10 mx-auto flex min-h-dvh w-full flex-col px-safe pb-safe",
        wide ? "max-w-3xl" : "max-w-md",
        className
      )}
    >
      {back && <BackBar href={back.href} label={back.label} />}
      {children}
    </motion.main>
  );
}

function BackBar({ href, label }: { href: string; label: string }) {
  return (
    // Sticky (not fixed) so it participates in flow and reserves its own
    // space. The blur + fade below stop page content from showing through it
    // as it scrolls underneath.
    <div className="sticky top-0 z-40 -mx-5 px-5 pt-safe backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/85 via-black/60 to-transparent"
      />
      <div className="relative flex items-center gap-3 pb-3">
        <Link
          href={href}
          onClick={() => haptic("tap")}
          aria-label={`Back to ${label}`}
          className={cn(
            "glass tap-target inline-flex items-center justify-center rounded-pill",
            "size-11 text-ink-200 shadow-tile",
            "transition-colors duration-200 hover:text-white hover:border-brand-300/35 active:scale-95"
          )}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        <span className="text-sm font-medium text-ink-400">{label}</span>
      </div>
      {/* Softens the boundary where content emerges from under the bar. */}
      <div className="pointer-events-none absolute inset-x-0 top-full h-6 bg-linear-to-b from-black/70 to-transparent" />
    </div>
  );
}

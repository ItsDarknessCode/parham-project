"use client";

import { MotionConfig } from "framer-motion";
import { ToastProvider } from "@/components/toast";
import { Celebration } from "@/components/celebration";

/**
 * Client-side providers for the whole app.
 *
 * `reducedMotion="user"` makes framer-motion respect the OS setting globally:
 * transform/layout animations are dropped while opacity still cross-fades, so
 * reveals resolve to visible instead of being stuck hidden. The CSS media
 * query in globals.css only covers CSS animations — this covers JS ones.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        {children}
        {/* Inert on 364 days a year; takes over the screen on 14 August. */}
        <Celebration />
      </ToastProvider>
    </MotionConfig>
  );
}

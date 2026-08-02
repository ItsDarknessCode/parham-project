"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PartyPopper, X } from "lucide-react";
import { Confetti } from "@/components/confetti";
import { Cake } from "@/components/cake";
import { birthdayState } from "@/lib/birthday";
import { useTicker } from "@/lib/use-ticker";
import { site } from "@/lib/site";
import { haptic } from "@/lib/haptics";

/**
 * Site-wide birthday takeover — mounted in the root layout, so it fires on
 * every page on 14 August (Tehran time) and is completely inert on every
 * other day of the year.
 *
 * Deliberately dismissible: a celebration that cannot be closed is an
 * obstacle. Once dismissed it stays dismissed for the session.
 */
export function Celebration() {
  /*
   * Re-evaluated every five minutes, so a page left open overnight stops
   * celebrating once Tehran ticks past midnight into the 15th. Driven by the
   * ticker rather than an effect + setState, which keeps the server snapshot
   * correct (null → renders nothing) and avoids cascading renders.
   */
  const tick = useTicker(5 * 60 * 1000);
  const state = React.useMemo(
    () => (tick === null ? null : birthdayState()),
    [tick]
  );

  // Starts at 1 so simply mounting on the day fires the opening burst; the
  // button increments it to fire again.
  const [burst, setBurst] = React.useState(1);
  const [dismissed, setDismissed] = React.useState(false);

  if (!state?.isBirthday) return null;
  const age = state.age;

  return (
    <>
      <Confetti trigger={burst} />

      <AnimatePresence>
        {!dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 16,
              scale: 0.97,
              transition: { duration: 0.18 },
            }}
            transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.35 }}
            className="fixed inset-x-0 bottom-safe z-140 mx-auto flex w-[min(94vw,26rem)] justify-center px-2"
            role="status"
            aria-live="polite"
          >
            {/*
              Near-opaque, not `glass`: this floats over page content, and a
              translucent panel let the headline underneath bleed through and
              collide with this one.
            */}
            <div className="edge-light relative w-full overflow-hidden rounded-card border border-brand-300/25 bg-[#060a14]/96 p-4 pr-11 shadow-glow backdrop-blur-2xl">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-12 size-32 rounded-full bg-brand-500/40 blur-2xl"
              />

              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss birthday message"
                className="tap-target absolute right-1 top-1 inline-flex items-center justify-center rounded-pill text-ink-400 transition-colors hover:text-white"
              >
                <X className="size-4.5" aria-hidden="true" />
              </button>

              <div className="relative flex items-center gap-3">
                <span className="animate-float shrink-0">
                  <Cake size={64} />
                </span>

                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold leading-tight text-white text-glow">
                    Happy birthday, {site.firstName}!
                  </p>
                  <p className="mt-0.5 text-sm text-ink-300">
                    <span className="tabular font-bold text-brand-200">
                      {age}
                    </span>{" "}
                    today
                  </p>
                  {/*
                    `dir="rtl"` isolates the Persian run. Inline inside an LTR
                    sentence the bidi algorithm reorders it to "۲۴ ۱۳۸۷ مرداد",
                    so it gets its own block with an explicit direction.
                  */}
                  <p dir="rtl" className="mt-0.5 text-left text-xs text-ink-400">
                    {site.birthdayPersian}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      haptic("success");
                      setBurst((n) => n + 1);
                    }}
                    className="mt-2.5 inline-flex min-h-11 items-center gap-2 rounded-pill bg-[linear-gradient(135deg,#3b82f6,#1d4ed8)] px-4 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(59,130,246,0.9)] transition-transform active:scale-95"
                  >
                    <PartyPopper className="size-4" aria-hidden="true" />
                    Celebrate again
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

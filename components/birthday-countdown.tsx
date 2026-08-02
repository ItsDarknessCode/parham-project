"use client";

import * as React from "react";
import { Cake, PartyPopper } from "lucide-react";
import { useTicker } from "@/lib/use-ticker";
import { birthdayState } from "@/lib/birthday";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Permanent birthday countdown.
 *
 * Two faces: an ordinary "N days to go" card for 364 days of the year, and a
 * celebratory one on 14 August itself. It never disappears — the year simply
 * rolls over, because `birthdayState` always resolves the *next* occurrence.
 */
export function BirthdayCountdown({ className }: { className?: string }) {
  // A minute is enough: the hour/minute readout only matters in the last day.
  const tick = useTicker(30_000);
  const state = React.useMemo(
    () => (tick === null ? null : birthdayState()),
    [tick]
  );

  if (state?.isBirthday) {
    return (
      <div
        className={cn(
          "glass-strong edge-light relative overflow-hidden rounded-card p-5",
          "shadow-glow",
          className
        )}
      >
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-10 size-32 rounded-full bg-brand-500/40 blur-2xl"
        />
        <div className="relative flex items-center gap-4">
          <span className="animate-float flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#60a5fa,#2563eb)] text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.9)]">
            <PartyPopper className="size-7" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-2xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              Today
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold leading-tight text-white text-glow">
              Happy birthday!
            </p>
            <p className="mt-0.5 text-sm text-ink-300">
              {site.firstName} turns{" "}
              <span className="tabular font-bold text-brand-200">
                {state.age}
              </span>{" "}
              today
            </p>
          </div>
        </div>
      </div>
    );
  }

  const days = state?.daysUntil ?? null;
  const underADay = days === 1;

  return (
    <div
      className={cn(
        "glass edge-light relative overflow-hidden rounded-card p-5",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-12 size-32 rounded-full bg-brand-600/25 blur-2xl"
      />

      <div className="relative flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/6 text-brand-300 ring-1 ring-inset ring-white/10">
          <Cake className="size-6" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-2xs font-semibold uppercase tracking-[0.18em] text-ink-500">
            Next birthday
          </p>

          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="tabular text-3xl font-extrabold leading-none text-white text-glow-soft">
              {days ?? "··"}
            </span>
            <span className="text-sm font-medium text-ink-300">
              {days === 1 ? "day to go" : "days to go"}
            </span>
          </p>

          <p className="mt-1.5 text-xs text-ink-500">
            {underADay && state
              ? `${state.hoursUntil}h ${state.minutesUntil}m — turning ${state.turning}`
              : `14 August · turning ${state?.turning ?? "··"}`}
          </p>
        </div>
      </div>

      {/* Progress through the current year of life. */}
      <div className="relative mt-4">
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-white/8"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={state ? Math.round(state.yearProgress * 100) : 0}
          aria-label="Progress through the current year of life"
        >
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#1d4ed8,#3b82f6,#93c5fd)] transition-[width] duration-700 ease-out"
            style={{ width: `${(state?.yearProgress ?? 0) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

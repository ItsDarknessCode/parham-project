"use client";

import * as React from "react";
import { birthdayState } from "@/lib/birthday";
import { useTicker } from "@/lib/use-ticker";

/**
 * Live age readout.
 *
 * Whole years come from `birthdayState`, which counts calendar years in
 * Tehran time (not by dividing milliseconds, which drifts across leap years).
 * The fractional part is what ticks. Client-only, because the server has no
 * "now" when the page is prerendered.
 */
export function AgeCounter() {
  const tick = useTicker(30_000);
  const state = React.useMemo(
    () => (tick === null ? null : birthdayState()),
    [tick]
  );

  const fraction = state
    ? state.yearProgress.toFixed(6).slice(2, 8)
    : "······";

  return (
    <div className="flex h-full flex-col">
      <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-ink-500">
        Age
      </span>

      <span className="mt-1.5 flex items-baseline font-display leading-none">
        <span className="tabular text-4xl font-extrabold text-white text-glow-soft">
          {state?.age ?? "··"}
        </span>
        <span className="tabular text-base font-semibold text-brand-400">
          .{fraction}
        </span>
      </span>

      <span className="mt-auto pt-2 text-xs text-ink-500">
        {state === null
          ? " "
          : state.isBirthday
            ? "Birthday is today"
            : `Turning ${state.turning} in ${state.daysUntil} ${
                state.daysUntil === 1 ? "day" : "days"
              }`}
      </span>
    </div>
  );
}

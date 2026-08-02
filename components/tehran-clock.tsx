"use client";

import * as React from "react";
import { useTicker } from "@/lib/use-ticker";
import {
  isAwake,
  tehranDate,
  tehranPersianDate,
  tehranTime,
} from "@/lib/birthday";

/**
 * Live Tehran clock.
 *
 * Renders a stable placeholder on the server (the build machine cannot know
 * "now"), then fills in after hydration — the same reason `useTicker` exists.
 * Widths are reserved so nothing reflows when the real values land.
 */
export function TehranClock({ compact = false }: { compact?: boolean }) {
  const tick = useTicker(20_000);

  const state = React.useMemo(() => {
    if (tick === null) return null;
    const now = new Date();
    return {
      time: tehranTime(now),
      date: tehranDate(now),
      persian: tehranPersianDate(now),
      awake: isAwake(now),
    };
  }, [tick]);

  if (compact) {
    return (
      <span className="glass inline-flex items-center gap-2.5 rounded-pill px-3.5 py-2 text-xs font-medium text-ink-200">
        <StatusDot awake={state?.awake} />
        <span className="tabular min-w-25">
          {state === null ? (
            <span className="text-ink-500">Tehran ··:··</span>
          ) : (
            <>
              <span className="text-ink-400">Tehran</span>{" "}
              <span className="text-white">{state.time}</span>
            </>
          )}
        </span>
      </span>
    );
  }

  return (
    <div className="glass edge-light flex items-center gap-4 rounded-tile px-4 py-3">
      <StatusDot awake={state?.awake} large />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-2xs font-semibold uppercase tracking-[0.2em] text-ink-500">
            Tehran
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-linear-to-r from-white/15 to-transparent"
          />
        </div>

        <div className="mt-1 flex items-baseline gap-2.5">
          <span className="tabular min-w-[5ch] text-2xl font-bold leading-none text-white text-glow-soft">
            {state?.time ?? "··:··"}
          </span>
          <span className="truncate text-sm text-ink-400">
            {state?.date ?? " "}
          </span>
        </div>

        {/* Persian civil date, rendered RTL so the numerals sit correctly. */}
        <div dir="rtl" className="mt-1 truncate text-xs text-ink-500">
          {state?.persian ?? " "}
        </div>
      </div>
    </div>
  );
}

function StatusDot({ awake, large = false }: { awake?: boolean; large?: boolean }) {
  const size = large ? "size-2.5" : "size-2";
  return (
    <span className={`relative flex ${size} shrink-0`}>
      {awake && (
        <span
          className={`absolute inline-flex ${size} animate-pulse-ring rounded-full bg-emerald-400`}
        />
      )}
      <span
        className={`relative inline-flex ${size} rounded-full ${
          awake === undefined
            ? "bg-ink-600"
            : awake
              ? "bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]"
              : "bg-amber-400 shadow-[0_0_10px_2px_rgba(251,191,36,0.5)]"
        }`}
      />
      {/* Status is spelled out, never colour-only — WCAG 1.4.1. */}
      <span className="sr-only">
        {awake === undefined
          ? "Loading local time"
          : awake
            ? "Likely available"
            : "Likely asleep"}
      </span>
    </span>
  );
}

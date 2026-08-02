/**
 * Tiny haptic helper.
 *
 * `navigator.vibrate` is Android-only — iOS Safari has never shipped it. Rather
 * than fake it, we simply no-op there; the visual press states carry the
 * feedback on iPhone. Guarded for SSR and for users who asked for less motion.
 */

type Pattern = "tap" | "success" | "warn";

const PATTERNS: Record<Pattern, number | number[]> = {
  tap: 8,
  success: [12, 40, 18],
  warn: [24, 60, 24],
};

export function haptic(pattern: Pattern = "tap") {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;

  try {
    navigator.vibrate(PATTERNS[pattern]);
  } catch {
    // Vibration can throw if the document isn't user-activated yet. Ignore.
  }
}

"use client";

import * as React from "react";

/**
 * Subscribes to the passage of time.
 *
 * Returns `null` during SSR and hydration, then a bucket number that changes
 * once per `intervalMs`. Built on `useSyncExternalStore` rather than
 * `useEffect` + `setState` because the clock genuinely *is* an external store:
 * this gets us a correct server snapshot (so no hydration mismatch) without
 * the cascading re-render an effect-driven version causes.
 *
 * The bucket is a primitive, so it is referentially stable between ticks and
 * `getSnapshot` never triggers an infinite update loop.
 */
export function useTicker(intervalMs: number): number | null {
  const subscribe = React.useCallback(
    (onStoreChange: () => void) => {
      const id = setInterval(onStoreChange, intervalMs);
      return () => clearInterval(id);
    },
    [intervalMs]
  );

  const getSnapshot = React.useCallback(
    () => Math.floor(Date.now() / intervalMs),
    [intervalMs]
  );

  const getServerSnapshot = React.useCallback(() => null, []);

  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

"use client";

import { useSyncExternalStore } from "react";

const STEP = 30_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, STEP);
  return () => clearInterval(timer);
}

/**
 * The current time in ms, refreshed every 30 seconds. Null on the server and
 * during hydration, so a prerendered page never carries a stale clock.
 */
export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / STEP) * STEP,
    () => null,
  );
}

"use client";

import { useMemo, useSyncExternalStore } from "react";

type NavigatorExtras = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function query(q: string) {
  return typeof window !== "undefined" && window.matchMedia(q).matches;
}

/** True on devices where heavy effects (canvas, cursor, pinning) should be skipped. */
export function isLowPower() {
  if (typeof navigator === "undefined") return true;
  const n = navigator as NavigatorExtras;
  if (n.connection?.saveData) return true;
  if (typeof n.deviceMemory === "number" && n.deviceMemory < 4) return true;
  if (typeof n.hardwareConcurrency === "number" && n.hardwareConcurrency < 4) return true;
  return false;
}

export function prefersReducedMotion() {
  return query("(prefers-reduced-motion: reduce)");
}

export function hasFinePointer() {
  return query("(hover: hover) and (pointer: fine)");
}

function subscribeMedia(q: string) {
  return (cb: () => void) => {
    const m = window.matchMedia(q);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  };
}

/** Reactive media query. Returns false on the server. */
export function useMediaQuery(q: string) {
  const subscribe = useMemo(() => subscribeMedia(q), [q]);
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(q).matches,
    () => false,
  );
}

/** Desktop with a mouse, motion allowed, and not a low-power device. */
export function useRichMotion() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  return fine && !reduced && !isLowPower();
}

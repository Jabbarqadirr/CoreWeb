"use client";

import { useEffect, useState } from "react";

/**
 * Mount/unmount with CSS transitions, no animation library.
 * `mounted`: keep the element in the DOM. `visible`: apply the "open" styles.
 * On close, `visible` drops first and the element unmounts after `exitMs`.
 */
export function usePresence(open: boolean, exitMs: number) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    let raf2 = 0;
    if (open) {
      // Two frames: let the closed styles paint once so the transition runs.
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    const raf = requestAnimationFrame(() => setVisible(false));
    const timer = window.setTimeout(() => setMounted(false), exitMs);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [open, exitMs]);

  return { mounted, visible };
}

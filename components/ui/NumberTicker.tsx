"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/device";

const format = (n: number, suffix: string) => `${Math.round(n).toLocaleString("en-US")}${suffix}`;

/** Counts up to a real number once it scrolls into view. Only use with real figures. */
export function NumberTicker({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    el.textContent = format(0, suffix);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1000);
          // easeOutExpo, close to the house curve
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          el.textContent = format(value * eased, suffix);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = format(value, suffix);
    };
  }, [value, suffix]);

  return <span ref={ref}>{format(value, suffix)}</span>;
}

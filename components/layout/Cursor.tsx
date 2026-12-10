"use client";

import { useEffect, useRef } from "react";
import { useRichMotion } from "@/lib/device";

/** A small ring that trails the pointer and swells over interactive elements. Desktop only. */
export function Cursor() {
  const rich = useRichMotion();
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rich) return;
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, scale = 1, target = 1;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const hit = (e.target as Element | null)?.closest?.("a, button, [role='button'], input, select, textarea, label");
      target = hit ? 2.4 : 1;
      el.style.opacity = "1";
    };
    const leave = () => (el.style.opacity = "0");
    const down = () => (target = 0.7);
    const up = () => (target = 1);
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      scale += (target - scale) * 0.15;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [rich]);

  if (!rich) return null;
  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] size-4 rounded-full border border-paper opacity-0 mix-blend-difference transition-opacity duration-300"
    />
  );
}

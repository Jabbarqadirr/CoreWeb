"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRichMotion } from "@/lib/device";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; previews: ReactNode[]; labels: string[] };

/**
 * Desktop only: while a service row is hovered, a small preview of that kind of
 * work trails the cursor. Rows mark themselves with data-index.
 * Previews mount the first time their row is hovered, and the card is portalled
 * to <body> so the section itself can keep content-visibility containment.
 */
export function ServicesPreview({ children, previews, labels }: Props) {
  const rich = useRichMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  if (active !== null && !seen.has(active)) setSeen(new Set(seen).add(active));

  useEffect(() => {
    const area = wrap.current;
    const el = card.current;
    if (!rich || !area || !el) return;
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      raf = 0,
      rot = 0;

    const tick = () => {
      const dx = tx - x;
      x += dx * 0.14;
      y += (ty - y) * 0.14;
      rot += (Math.max(-8, Math.min(8, dx * 0.06)) - rot) * 0.1;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(2.5rem, -50%) rotate(${rot.toFixed(2)}deg)`;
      raf =
        Math.abs(dx) + Math.abs(ty - y) + Math.abs(rot) > 0.1
          ? requestAnimationFrame(tick)
          : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!x && !y) {
        x = tx;
        y = ty;
      }
      const row = (e.target as Element).closest<HTMLElement>("[data-index]");
      setActive(row ? Number(row.dataset.index) : null);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => setActive(null);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [rich]);

  return (
    <div ref={wrap} className="relative">
      {children}
      {rich &&
        createPortal(
          <div
            ref={card}
            aria-hidden="true"
            className={cn(
              "pointer-events-none fixed left-0 top-0 z-40 w-[22rem] transition-[opacity,scale] duration-500 ease-house",
              active === null ? "scale-75 opacity-0" : "scale-100 opacity-100",
            )}
          >
            <div className="overflow-hidden rounded-2xl border border-paper/15 bg-[#1a1915] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]">
              <div className="relative h-[15rem] overflow-hidden">
                {previews.map((p, i) =>
                  seen.has(i) ? (
                    <div
                      key={i}
                      className={cn(
                        "absolute inset-0 flex items-center justify-center p-5 transition-[opacity,transform] duration-500 ease-house",
                        active === i
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0",
                      )}
                    >
                      <div className="w-[36rem] shrink-0 scale-[0.55]">{p}</div>
                    </div>
                  ) : null,
                )}
              </div>
              <p className="meta flex items-center justify-between border-t border-paper/10 px-4 py-3 text-paper/80">
                <span>{active !== null ? labels[active] : ""}</span>
                <span className="text-acid">View →</span>
              </p>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

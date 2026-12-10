"use client";

import { useEffect, useRef } from "react";

const SPACING = 30;
const INK_DOT = "rgba(238,234,226,0.16)";
const ACID = [212, 245, 66];

/**
 * A quiet dot field. A soft "lens" drifts slowly and leans toward the pointer;
 * dots under it swell and the closest ones pick up the accent.
 * Pauses offscreen and in background tabs.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pointer = { x: 0.68, y: 0.42, active: false };
    const lens = { x: 0.68, y: 0.42 };
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      // Slow Lissajous drift, biased toward the pointer when it's over the hero.
      const dx = 0.66 + Math.sin(t * 0.17) * 0.16;
      const dy = 0.45 + Math.sin(t * 0.23 + 1.3) * 0.18;
      const tx = pointer.active ? dx * 0.4 + pointer.x * 0.6 : dx;
      const ty = pointer.active ? dy * 0.4 + pointer.y * 0.6 : dy;
      lens.x += (tx - lens.x) * 0.035;
      lens.y += (ty - lens.y) * 0.035;

      const lx = lens.x * w, ly = lens.y * h;
      const radius = Math.min(Math.max(w, h) * 0.24, 320);
      ctx.clearRect(0, 0, w, h);

      const ox = (w % SPACING) / 2, oy = (h % SPACING) / 2;
      for (let x = ox; x <= w; x += SPACING) {
        for (let y = oy; y <= h; y += SPACING) {
          const d = Math.hypot(x - lx, y - ly);
          const k = Math.max(0, 1 - d / radius);
          const e = k * k * (3 - 2 * k);
          // Dots are pushed outward slightly, like under a lens.
          const push = e * 7;
          const px = x + ((x - lx) / (d || 1)) * push;
          const py = y + ((y - ly) / (d || 1)) * push;
          const size = 0.9 + e * 2.6;
          if (e > 0.62) {
            ctx.fillStyle = `rgba(${ACID[0]},${ACID[1]},${ACID[2]},${0.35 + (e - 0.62) * 1.6})`;
          } else {
            ctx.fillStyle = INK_DOT;
          }
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / r.width;
      pointer.y = (e.clientY - r.top) / r.height;
      pointer.active = pointer.y >= 0 && pointer.y <= 1;
    };

    const io = new IntersectionObserver(([entry]) => {
      const next = entry.isIntersecting && !document.hidden;
      if (next && !visible) raf = requestAnimationFrame(draw);
      visible = next;
    });
    const onVis = () => {
      const next = !document.hidden;
      if (next && !visible) raf = requestAnimationFrame(draw);
      visible = next;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full animate-[fade-in_1.2s_ease_forwards] opacity-0" />;
}

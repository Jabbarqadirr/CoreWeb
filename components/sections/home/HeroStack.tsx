"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { business } from "@/data/content";
import { useRichMotion } from "@/lib/device";
import { cn } from "@/lib/cn";

/**
 * The work, in miniature: a site, the dashboard behind it, and the WhatsApp
 * chat it sends people to. Layers drift at different depths with the pointer.
 */
export function HeroStack({ className }: { className?: string }) {
  const rich = useRichMotion();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!rich || !el) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [rich]);

  return (
    <div ref={root} aria-hidden="true" className={cn("relative select-none [--px:0] [--py:0]", className)}>
      {/* Back: the site */}
      <Layer depth={10} delay={0.35} className="left-0 top-[4%] w-[86%]" tilt={-2}>
        <div className="overflow-hidden rounded-xl border border-paper/15 bg-[#1a1915] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2 border-b border-paper/10 px-3 py-2">
            <span className="flex gap-1">
              <i className="block size-1.5 rounded-full bg-paper/30" />
              <i className="block size-1.5 rounded-full bg-paper/30" />
              <i className="block size-1.5 rounded-full bg-paper/30" />
            </span>
            <span className="ml-1 flex-1 truncate rounded-full bg-paper/[0.06] px-2.5 py-0.5 font-mono text-[0.6rem] text-paper/70">yourbusiness.com</span>
          </div>
          <div className="relative p-[6%]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <i className="block size-3 rounded-[3px] bg-acid" />
                <i className="block h-1.5 w-10 rounded-full bg-paper/50" />
              </span>
              <span className="flex gap-2.5">
                <i className="block h-1 w-6 rounded-full bg-paper/25" />
                <i className="block h-1 w-6 rounded-full bg-paper/25" />
                <i className="block h-1 w-6 rounded-full bg-paper/25" />
              </span>
            </div>
            <div className="mt-[9%] grid grid-cols-[1.25fr_1fr] gap-[6%]">
              <div className="space-y-2">
                <i className="block h-3 w-[95%] rounded-sm bg-paper/85 sm:h-4" />
                <i className="block h-3 w-[72%] rounded-sm bg-paper/85 sm:h-4" />
                <i className="block h-3 w-[48%] rounded-sm bg-acid sm:h-4" />
                <div className="space-y-1 pt-2">
                  <i className="block h-1 w-[85%] rounded-full bg-paper/20" />
                  <i className="block h-1 w-[70%] rounded-full bg-paper/20" />
                </div>
                <span className="mt-3 inline-flex rounded-full bg-paper px-3 py-1">
                  <i className="block h-1 w-8 rounded-full bg-ink" />
                </span>
              </div>
              <div className="aspect-[4/5] rounded-md bg-[repeating-linear-gradient(135deg,rgba(238,234,226,0.09)_0_2px,transparent_2px_9px)]" />
            </div>
          </div>
        </div>
      </Layer>

      {/* Middle: the dashboard behind it */}
      <Layer depth={22} delay={0.5} className="right-0 top-[46%] w-[54%]" tilt={3}>
        <div className="rounded-xl border border-ink/10 bg-paper p-[7%] text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6rem] uppercase tracking-wider text-ink/75">Orders · this week</span>
            <i className="block size-2 rounded-full bg-ink" />
          </div>
          <div className="mt-4 flex h-16 items-end gap-1 sm:h-20">
            {[38, 55, 46, 70, 58, 84, 66].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} className={cn("block flex-1 rounded-[2px]", i === 5 ? "bg-ink" : "bg-ink/20")} />
            ))}
          </div>
          <div className="mt-3 flex justify-between font-mono text-[0.55rem] text-ink/75">
            <span>Mon</span>
            <span>Sun</span>
          </div>
        </div>
      </Layer>

      {/* Front: the WhatsApp chat it sends people to */}
      <Layer depth={36} delay={0.65} className="bottom-[2%] left-[4%] w-[58%]" tilt={-3}>
        <div className="rounded-2xl border border-paper/15 bg-[#22211c] p-[6%] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
          <p className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-paper/70">
            <i className="block size-1.5 rounded-full bg-acid" /> WhatsApp · {business.name}
          </p>
          <p className="mt-3 w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-paper/10 px-3 py-2 text-[0.72rem] leading-snug text-paper sm:text-[0.8rem]">
            Hi, I saw the Growth package. Can you start next month?
          </p>
          <p className="ml-auto mt-2 w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-acid px-3 py-2 text-[0.72rem] leading-snug text-ink sm:text-[0.8rem]">
            Yes. Send a few lines about the project and we&apos;ll reply with a plan.
          </p>
        </div>
      </Layer>

      {/* Sticker */}
      <Layer depth={48} delay={0.85} className="right-[6%] top-0" tilt={8}>
        <span className="accent-word inline-block rounded-full bg-acid px-4 py-1.5 text-[1.05rem] text-ink shadow-[0_12px_30px_-12px_rgba(0,0,0,0.8)]">
          live in 2–4 weeks
        </span>
      </Layer>
    </div>
  );
}

function Layer({ children, depth, delay, className, tilt = 0 }: { children: ReactNode; depth: number; delay: number; className?: string; tilt?: number }) {
  return (
    <div
      data-reveal="up"
      data-reveal-load=""
      style={{ "--d": `calc(var(--intro, 0s) + ${delay}s)`, "--ry": "48px" } as CSSProperties}
      className={cn("absolute", className)}
    >
      <div
        style={{
          transform: `translate3d(calc(var(--px) * ${depth}px), calc(var(--py) * ${depth * 0.7}px), 0) rotate(${tilt}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

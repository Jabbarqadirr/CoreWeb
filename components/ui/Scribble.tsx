import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Props = { className?: string; delay?: number; afterIntro?: boolean };

const delayStyle = (delay: number, afterIntro?: boolean) =>
  ({ "--d": afterIntro ? `calc(var(--intro, 0s) + ${delay}s)` : `${delay}s` }) as CSSProperties;

/** A loose, hand-drawn underline. Place inside a relative parent. */
export function HandUnderline({ className, delay = 0.4, afterIntro }: Props) {
  return (
    <svg aria-hidden="true" data-reveal="draw" style={delayStyle(delay, afterIntro)} viewBox="0 0 300 24" preserveAspectRatio="none" className={cn("pointer-events-none absolute left-0 w-full", className)}>
      <path pathLength={1} d="M3 15.5C48 9 104 6.5 160 8.2c45 1.4 92 4.1 136 9.3M40 19.5c52-4.2 128-5 190-2.4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** A hand-drawn curved arrow pointing down-right. */
export function HandArrow({ className, delay = 0.2, afterIntro }: Props) {
  return (
    <svg aria-hidden="true" data-reveal="draw" style={delayStyle(delay, afterIntro)} viewBox="0 0 90 70" className={cn("pointer-events-none", className)}>
      <path pathLength={1} d="M6 8c10 30 32 47 70 50M62 46l15 12.5L60 66" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A loose hand-drawn circle, for ringing a word or price. */
export function HandCircle({ className, delay = 0.5, afterIntro }: Props) {
  return (
    <svg aria-hidden="true" data-reveal="draw" style={delayStyle(delay, afterIntro)} viewBox="0 0 200 90" preserveAspectRatio="none" className={cn("pointer-events-none absolute", className)}>
      <path pathLength={1} d="M112 6C58 2 9 20 6 45c-3 26 52 40 106 38 50-2 84-16 82-40C192 18 140 4 86 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

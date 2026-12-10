import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Add the first-visit loader offset (--intro) to the delay. */
  afterIntro?: boolean;
  /** Distance in px to travel up. */
  y?: number;
  /** Play on mount instead of on scroll. */
  onLoad?: boolean;
  /** Move without fading. Use for the main text above the fold so it counts for LCP. */
  rise?: boolean;
  as?: "div" | "li" | "section" | "p" | "article";
};

/** Fade-up when scrolled into view. CSS only; see RevealObserver. */
export function Reveal({ children, className, delay = 0, afterIntro, y = 28, onLoad, rise, as: Tag = "div" }: Props) {
  const style = {
    "--d": afterIntro ? `calc(var(--intro, 0s) + ${delay}s)` : `${delay}s`,
    "--ry": `${y}px`,
  } as CSSProperties;
  return (
    <Tag className={className} data-reveal={rise ? "rise" : "up"} data-reveal-load={onLoad ? "" : undefined} style={style}>
      {children}
    </Tag>
  );
}

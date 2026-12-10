import type { CSSProperties } from "react";
import type { HeadlinePart } from "@/data/content";
import { cn } from "@/lib/cn";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

type Props = {
  parts: HeadlinePart[] | string;
  as?: Tag;
  className?: string;
  /** Seconds before the first word moves. */
  delay?: number;
  /** Add the first-visit loader offset (--intro) to the delay. */
  afterIntro?: boolean;
  /** "load" plays on mount, "view" when scrolled into view. */
  trigger?: "load" | "view";
  /** Force a line break after these part indexes. */
  breakAfter?: number[];
  id?: string;
};

/**
 * Word-by-word masked reveal, CSS only (see globals.css, RevealObserver).
 * Screen readers get the plain sentence; the animated words are hidden from them.
 */
export function SplitText({ parts, as: Tag = "h2", className, delay = 0, afterIntro, trigger = "view", breakAfter = [], id }: Props) {
  const list: HeadlinePart[] = typeof parts === "string" ? [{ text: parts }] : parts;
  const plain = list.map((p) => p.text).join(" ");
  const style = { "--d": afterIntro ? `calc(var(--intro, 0s) + ${delay}s)` : `${delay}s` } as CSSProperties;

  let i = 0;
  return (
    <Tag id={id} className={className} data-reveal="split" data-reveal-load={trigger === "load" ? "" : undefined} style={style}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {list.map((part, pi) => (
          <span key={pi}>
            {part.text.split(" ").map((w, wi) => (
              <span key={wi} className="split-mask">
                <span className={cn("split-word", part.accent && "accent-word text-acid")} style={{ "--i": i++ } as CSSProperties}>
                  {w}
                </span>
                {" "}
              </span>
            ))}
            {breakAfter.includes(pi) && <br />}
          </span>
        ))}
      </span>
    </Tag>
  );
}

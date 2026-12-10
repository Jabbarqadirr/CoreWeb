import { cn } from "@/lib/cn";

type Props = { items: string[]; className?: string; speed?: number };

/** Slow text marquee. Pure CSS, pauses on hover, stops under reduced motion. */
export function Marquee({ items, className, speed = 48 }: Props) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-[0.5em]">{item}</span>
          <span aria-hidden="true" className="mx-[0.35em] inline-block size-[0.18em] translate-y-[0.05em] bg-acid" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("group flex overflow-hidden whitespace-nowrap", className)}>
      <div
        className="flex w-max group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

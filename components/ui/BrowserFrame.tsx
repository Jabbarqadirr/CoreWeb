import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { url?: string; children: ReactNode; className?: string; tone?: "dark" | "light" };

/** Minimal browser chrome with a clip-path reveal on scroll (CSS, see RevealObserver). */
export function BrowserFrame({ url = "yourbusiness.com", children, className, tone = "dark" }: Props) {
  return (
    <figure
      aria-hidden="true"
      data-reveal="clip"
      className={cn(
        "overflow-hidden rounded-[10px] border",
        tone === "dark" ? "border-paper/15 bg-[#1a1915]" : "border-ink/15 bg-white/60",
        className,
      )}
    >
      <div className={cn("flex items-center gap-3 border-b px-3.5 py-2.5", tone === "dark" ? "border-paper/10" : "border-ink/10")}>
        <span className="flex gap-1.5">
          <i className="block size-2 rounded-full bg-current opacity-25" />
          <i className="block size-2 rounded-full bg-current opacity-25" />
          <i className="block size-2 rounded-full bg-current opacity-25" />
        </span>
        <span className={cn("meta flex-1 truncate rounded-full px-3 py-1 text-[0.65rem] normal-case tracking-normal opacity-70", tone === "dark" ? "bg-paper/[0.06]" : "bg-ink/[0.06]")}>
          {url}
        </span>
      </div>
      <div className="relative">{children}</div>
    </figure>
  );
}

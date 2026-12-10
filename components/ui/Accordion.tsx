"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";

type Item = { q: string; a: string };

/** One-open-at-a-time accordion. Height animates with a CSS grid-rows transition. */
export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className="border-t hairline">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-p${i}`;
        const btnId = `${base}-b${i}`;
        return (
          <li key={item.q} className="border-b hairline">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-8"
              >
                <span className="meta opacity-70">{pad(i + 1)}</span>
                <span className="display-sm transition-transform duration-500 ease-house group-hover:translate-x-1.5">{item.q}</span>
                <span aria-hidden="true" className="relative mt-2 block size-4">
                  <i className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <i className={cn("absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-500 ease-house", isOpen && "scale-y-0")} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cn(
                "grid transition-[grid-template-rows,opacity,visibility] duration-[600ms] ease-house",
                isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-8 pl-[calc(2.5rem+1rem)] text-[1.05rem] opacity-75 sm:pl-[calc(4rem+1rem)]">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

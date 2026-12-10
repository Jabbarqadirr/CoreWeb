"use client";

import { useEffect, useId, useRef, useState } from "react";
import { business, whatsappMessages } from "@/data/content";
import { cn } from "@/lib/cn";
import { usePresence } from "@/lib/usePresence";
import { waLink } from "@/lib/whatsapp";
import { ArrowGlyph } from "@/components/ui/Button";

const options = [
  { label: "Get a Quote", message: whatsappMessages.quote },
  { label: "Ask About Pricing", message: whatsappMessages.pricing },
  { label: "Book a Consultation", message: whatsappMessages.consultation },
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const panel = usePresence(open, 450);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[65] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {panel.mounted && (
          <div
            id={panelId}
            role="dialog"
            aria-label="Chat on WhatsApp"
            className={cn(
              "w-[min(20rem,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]",
              "transition-[opacity,transform] duration-[450ms] ease-house",
              panel.visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-[0.93] opacity-0",
            )}
          >
            <div className="border-b border-ink/10 px-5 pb-4 pt-5">
              <p className="meta mb-2 flex items-center gap-2 opacity-70">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#3a9a4f] opacity-60" />
                  <span className="relative size-2 rounded-full bg-[#3a9a4f]" />
                </span>
                {business.name} on WhatsApp
              </p>
              <p className="font-display text-2xl font-semibold tracking-[-0.03em]">Hi, how can we help?</p>
            </div>
            <ul className="p-2">
              {options.map((o) => (
                <li key={o.label}>
                  <a
                    href={waLink(o.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition-colors duration-300 hover:bg-ink/[0.06]"
                  >
                    {o.label}
                    <ArrowGlyph className="opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="p-3 pt-0">
              <a
                href={waLink(whatsappMessages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3.5 font-medium text-paper transition-colors duration-300 hover:bg-[#2a2823]"
              >
                Start Chat <ArrowGlyph />
              </a>
            </div>
          </div>
        )}

      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group relative flex size-14 items-center justify-center rounded-full bg-acid text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-house hover:scale-105 active:scale-95"
      >
        <span className="sr-only">{open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-6 transition-transform duration-500 ease-house", open && "rotate-90")}>
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" fill="none" />
          ) : (
            <path
              d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 4.9c.2 0 .4 0 .6.4l.8 1.8c.1.2 0 .5-.1.6l-.6.7c.6 1.2 1.6 2.2 2.9 2.8l.7-.8c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.4.6 0 .9-.7 1.9-1.7 1.9-3.2 0-6.4-3.1-6.4-6.4 0-1 .9-2.3 2-2.3Z"
              fill="currentColor"
            />
          )}
        </svg>
      </button>
    </div>
  );
}

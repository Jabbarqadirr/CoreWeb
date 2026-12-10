import type { ReactNode } from "react";
import { business, standards } from "@/data/content";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

type Tone = "dark" | "paper" | "acid" | "line";

const layout: Record<string, { span: string; tone: Tone; art: ReactNode }> = {
  speed: { span: "sm:col-span-2 lg:col-span-7", tone: "dark", art: <SpeedArt /> },
  edit: { span: "lg:col-span-5", tone: "paper", art: <EditArt /> },
  search: { span: "lg:col-span-4", tone: "line", art: <SearchArt /> },
  whatsapp: { span: "lg:col-span-4", tone: "acid", art: <WhatsAppArt /> },
  own: { span: "lg:col-span-4", tone: "dark", art: <OwnArt /> },
};

const tones: Record<Tone, string> = {
  dark: "bg-[#1a1915] border-paper/10",
  paper: "bg-paper text-ink border-transparent",
  acid: "bg-acid text-ink border-transparent",
  line: "bg-transparent border-paper/15",
};

/** What ships with every build. Five tiles, deliberately unequal. */
export function Standards() {
  return (
    <section aria-labelledby="standards-heading" className="section-y wrap defer-paint">
      <SectionHead id="standards-heading" index={2} label={standards.label} heading={standards.heading} body={standards.body} />

      <ul className="mt-16 grid gap-3 sm:grid-cols-2 md:mt-24 lg:grid-cols-12 lg:gap-4">
        {standards.items.map((item, i) => {
          const l = layout[item.id];
          return (
            <Reveal
              as="li"
              key={item.id}
              delay={(i % 3) * 0.08}
              className={cn(
                "group relative flex min-h-[22rem] flex-col overflow-hidden rounded-2xl border p-6 sm:p-8",
                tones[l.tone],
                l.span,
              )}
            >
              <div className="flex items-start justify-between gap-6">
                <h3 className="display-sm max-w-[16ch]">{item.title}</h3>
                <span className="meta opacity-70">{pad(i + 1)}</span>
              </div>
              <p className="mt-4 max-w-sm text-[0.98rem] opacity-80">{item.body}</p>
              <div aria-hidden="true" className="mt-auto pt-8">
                {l.art}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- fragments ---------- */

/** A page filling in, frame by frame, like a filmstrip of a phone load. */
function SpeedArt() {
  return (
    <div className="flex items-end gap-2 sm:gap-3">
      {[0, 1, 2, 3, 4].map((step) => (
        <div key={step} className="flex-1">
          <div className="aspect-[9/16] overflow-hidden rounded-lg border border-paper/15 bg-ink p-[10%]">
            {step >= 1 && <i className="block h-[6%] w-[45%] rounded-sm bg-acid" />}
            {step >= 2 && (
              <div className="mt-[14%] space-y-[8%]">
                <i className="block h-[7%] min-h-1.5 w-[90%] rounded-sm bg-paper/80" />
                <i className="block h-[7%] min-h-1.5 w-[65%] rounded-sm bg-paper/80" />
              </div>
            )}
            {step >= 3 && <div className="mt-[14%] aspect-[4/3] rounded-sm bg-[repeating-linear-gradient(135deg,rgba(238,234,226,0.12)_0_2px,transparent_2px_7px)]" />}
            {step >= 4 && <i className="mt-[14%] block h-[8%] min-h-2 w-[55%] rounded-full bg-paper" />}
          </div>
          <span className="meta mt-2 block text-[0.6rem] opacity-60">{step === 4 ? "ready" : pad(step + 1)}</span>
        </div>
      ))}
    </div>
  );
}

/** A content field mid-edit, caret blinking. */
function EditArt() {
  return (
    <div className="rounded-xl border border-ink/10 bg-white/70 p-4 text-ink shadow-[0_20px_40px_-28px_rgba(0,0,0,0.6)]">
      <p className="font-mono text-[0.62rem] uppercase tracking-wider text-ink/75">Edit page · Pricing</p>
      <span className="mt-3 block font-mono text-[0.62rem] uppercase tracking-wider text-ink/75">Price</span>
      <div className="mt-1 flex items-center rounded-md border-2 border-ink px-3 py-2 font-display text-xl font-semibold">
        $49<span className="ml-0.5 inline-block h-5 w-[2px] animate-[blink_1s_steps(1)_infinite] bg-ink" />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono text-[0.62rem] text-ink/75">Draft saved</span>
        <span className="rounded-full bg-ink px-3 py-1 text-[0.7rem] font-medium text-paper">Publish</span>
      </div>
    </div>
  );
}

/** A search result with your page on it. */
function SearchArt() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-full border border-paper/15 px-3 py-2 font-mono text-[0.7rem] text-paper/80">
        <i className="block size-2.5 rounded-full border border-current" /> bakery near me
      </div>
      <div className="border-l-2 border-acid pl-3">
        <p className="font-mono text-[0.6rem] text-paper/60">yourbusiness.com</p>
        <p className="text-[0.92rem] font-medium text-acid">Fresh bread daily | Your Bakery</p>
        <p className="text-[0.72rem] text-paper/60">Open 7am to 7pm. Order ahead on WhatsApp…</p>
      </div>
    </div>
  );
}

/** The floating button, prefilled message ready. */
function WhatsAppArt() {
  return (
    <div className="relative h-28">
      <div className="absolute bottom-0 left-0 max-w-[80%] rounded-2xl rounded-bl-sm bg-ink px-3.5 py-2.5 text-[0.8rem] leading-snug text-paper">
        Hi {business.name}, I&apos;d like a quote for…
      </div>
      <div className="absolute bottom-1 right-0 grid size-14 place-items-center rounded-full bg-ink text-acid transition-transform duration-700 ease-house group-hover:-rotate-12 group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="size-6">
          <path
            d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 4.9c.2 0 .4 0 .6.4l.8 1.8c.1.2 0 .5-.1.6l-.6.7c.6 1.2 1.6 2.2 2.9 2.8l.7-.8c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.4.6 0 .9-.7 1.9-1.7 1.9-3.2 0-6.4-3.1-6.4-6.4 0-1 .9-2.3 2-2.3Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

/** Three things, all in your name. */
function OwnArt() {
  return (
    <ul className="divide-y divide-paper/10 rounded-xl border border-paper/10 font-mono text-[0.72rem]">
      {["Domain", "Hosting", "Code & files"].map((k) => (
        <li key={k} className="flex items-center justify-between px-3.5 py-2.5">
          <span className="text-paper/70">{k}</span>
          <span className="flex items-center gap-2 text-paper">
            your name <i className="block size-1.5 bg-acid" />
          </span>
        </li>
      ))}
    </ul>
  );
}

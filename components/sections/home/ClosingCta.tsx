import type { CSSProperties } from "react";
import Link from "next/link";
import { closingCta, whatsappMessages, business } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import { ArrowGlyph } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { HandUnderline } from "@/components/ui/Scribble";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitText } from "@/components/ui/SplitText";

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="defer-paint relative overflow-hidden pt-[var(--section)] pb-10">
      <div className="wrap relative">
      <SectionLabel label={closingCta.label} className="mb-10" />
      <SplitText id="cta-heading" parts={closingCta.heading} breakAfter={[0]} className="display-xl max-w-[14ch]" />

      <div className="mt-16 grid items-center gap-12 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="max-w-sm text-[1.1rem] opacity-75">{closingCta.body}</p>
          <a
            href={waLink(whatsappMessages.default)}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-8 inline-flex items-center gap-3 text-[1.05rem]"
          >
            <span className="relative">
              {closingCta.whatsappLabel}
              <HandUnderline className="-bottom-3 h-3 text-acid" />
            </span>
            <ArrowGlyph />
          </a>
          <p className="meta mt-6 opacity-70">{business.whatsappDisplay}</p>
        </div>

        <div className="flex md:col-span-6 md:col-start-7 md:justify-end">
          <Magnetic strength={0.25}>
            <Link
              href={closingCta.button.href}
              className="group relative flex size-44 items-center justify-center overflow-hidden rounded-full bg-acid text-ink sm:size-56 lg:size-64"
            >
              <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-700 ease-house group-hover:translate-y-0" />
              <span className="relative flex flex-col items-center gap-2 font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                {closingCta.button.label}
                <ArrowGlyph className="size-6" />
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
      </div>
      <div aria-hidden="true" data-reveal="marquee" className="pointer-events-none mt-20 flex overflow-hidden opacity-80 md:mt-28">
        <div className="marquee-track flex w-max shrink-0" style={{ "--marquee-dur": "60s" } as CSSProperties}>
          {[0, 1].map((n) => (
            <svg key={n} viewBox="0 0 2600 220" className="h-[clamp(7rem,16vw,16rem)] w-auto shrink-0">
              <text x="0" y="180" textLength="2560" lengthAdjust="spacingAndGlyphs" fill="none" stroke="rgba(238,234,226,0.13)" strokeWidth="1.5" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 210, letterSpacing: "-0.04em" }}>
                Let&apos;s build it properly ·{" "}
              </text>
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}

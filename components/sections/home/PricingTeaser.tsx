import Link from "next/link";
import { packages, pricingPage, pricingTeaser } from "@/data/content";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { ArrowGlyph } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function PricingTeaser() {
  return (
    <section aria-labelledby="pricing-teaser" className="on-paper section-y defer-paint">
      <div className="wrap">
        <SectionHead id="pricing-teaser" index={3} label={pricingTeaser.label} heading={pricingTeaser.heading} />

        <ul className="mt-16 grid md:mt-24 md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal
              as="li"
              key={p.id}
              delay={i * 0.08}
              className={cn(
                "relative flex flex-col border-t border-ink/15 py-10 md:border-l md:border-t-0 md:px-8 md:py-4 md:first:border-l-0 md:first:pl-0",
                p.recommended && "my-2 rounded-xl border-2 !border-ink px-6 !py-8 md:-my-4 md:!py-10",
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display-sm">{p.name}</h3>
                {p.recommended && <span className="meta rounded-full bg-ink px-2.5 py-1 text-paper">{pricingPage.recommendedLabel}</span>}
              </div>
              <p className="mt-6 font-display text-[clamp(3rem,5.5vw,5rem)] font-semibold leading-none tracking-[-0.05em]">
                {formatPrice(p.price)}
              </p>
              <p className="mt-4 max-w-[26ch] opacity-70">{p.tagline}</p>
              <ul className="mt-8 space-y-2 text-[0.95rem]">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-current" />
                    {f}
                  </li>
                ))}
                {p.features.length > 3 && <li className="meta pt-1 opacity-70">+ {p.features.length - 3} more</li>}
              </ul>
            </Reveal>
          ))}
        </ul>

        <div className="mt-14 flex justify-end">
          <Link href={pricingTeaser.link.href} className="group inline-flex items-center gap-3 text-lg font-medium underline decoration-1 underline-offset-[6px]">
            {pricingTeaser.link.label} <ArrowGlyph />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { packages, pricingPage, whatsappMessages } from "@/data/content";
import { cn } from "@/lib/cn";
import { formatPrice, pad } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HandCircle } from "@/components/ui/Scribble";

export function Packages() {
  return (
    <section aria-label="Packages" className="wrap pb-[var(--section)]">
      <ul className="grid border-t border-paper/10 lg:grid-cols-3">
        {packages.map((p, i) => (
          <Reveal
            as="li"
            key={p.id}
            delay={i * 0.08}
            className={cn(
              "relative flex flex-col border-b border-paper/10 py-12 lg:border-b-0 lg:px-10 lg:py-14",
              i > 0 && !p.recommended && "lg:border-l",
              p.recommended && "z-[1] mb-4 mt-14 rounded-2xl border border-acid px-6 sm:px-8 lg:-my-px lg:rounded-none lg:rounded-b-2xl",
            )}
          >
            {p.recommended && (
              <span className="meta absolute -top-px left-6 -translate-y-full rounded-t-md bg-acid px-3 py-1.5 text-ink sm:left-8 lg:left-10">
                {pricingPage.recommendedLabel}
              </span>
            )}
            <p className="meta opacity-70">{pad(i + 1)}</p>
            <h2 className="display-md mt-4">{p.name}</h2>
            <p className="mt-3 max-w-[28ch] opacity-70">{p.tagline}</p>

            <p className="relative mt-10 w-fit font-display text-[clamp(3.75rem,7vw,6.5rem)] font-semibold leading-none tracking-[-0.055em]">
              {formatPrice(p.price)}
              {p.recommended && <HandCircle className="-inset-x-5 -inset-y-4 h-[calc(100%+2rem)] w-[calc(100%+2.5rem)] text-acid" />}
            </p>
            <p className="meta mt-3 opacity-70">One-off, USD</p>

            <ul className="mt-10 flex-1 border-t border-paper/10">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 border-b border-paper/10 py-3 text-[0.98rem]">
                  <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-acid" />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              href={waLink(whatsappMessages.package(p.name, formatPrice(p.price)))}
              external
              variant={p.recommended ? "solid" : "outline"}
              className="mt-10 w-full justify-between"
              ariaLabel={`${pricingPage.buttonLabel}: ${p.name} package`}
            >
              {pricingPage.buttonLabel}
            </Button>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

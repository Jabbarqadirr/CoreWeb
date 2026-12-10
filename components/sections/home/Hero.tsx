import { activeHeadline, hero, heroHeadlines, packages } from "@/data/content";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { HandArrow } from "@/components/ui/Scribble";
import { SplitText } from "@/components/ui/SplitText";
import { HeroBackdrop } from "./HeroBackdrop";

const fromPrice = Math.min(...packages.map((p) => p.price));

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]">
      <HeroBackdrop />

      <div className="wrap relative flex flex-1 flex-col justify-between gap-12 pb-10 pt-10 sm:pt-16 md:pb-14">
        <Reveal onLoad afterIntro y={24} className="flex items-start justify-between gap-6">
          <p className="meta max-w-[14rem] opacity-70">{hero.eyebrow}</p>
          <p className="meta hidden text-right opacity-70 sm:block">
            WordPress / Next.js
            <br />
            Stores / Dashboards / AI
          </p>
        </Reveal>

        <SplitText
          as="h1"
          trigger="load"
          afterIntro
          parts={heroHeadlines[activeHeadline]}
          className="display-xl max-w-[12ch] -ml-[0.04em]"
        />

        <div className="grid items-end gap-10 md:grid-cols-12">
          <Reveal onLoad rise afterIntro delay={0.35} y={24} className="md:col-span-5">
            <p className="max-w-md text-[1.1rem] leading-relaxed opacity-80 md:text-[1.2rem]">{hero.subline}</p>
            <p className="meta mt-6 opacity-70">{hero.note}</p>
          </Reveal>

          <Reveal onLoad afterIntro delay={0.5} y={24} className="relative flex flex-wrap items-center gap-3 md:col-span-6 md:col-start-7 md:justify-end">
            <div className="pointer-events-none absolute -top-16 right-2 hidden items-end gap-1 text-acid md:flex lg:right-40">
              <span className="accent-word -rotate-6 text-xl">from {formatPrice(fromPrice)}</span>
              <HandArrow className="h-10 w-12 translate-y-3 rotate-[20deg]" delay={0.9} afterIntro />
            </div>
            <Magnetic>
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            </Magnetic>
            <Magnetic>
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

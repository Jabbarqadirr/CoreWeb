import Link from "next/link";
import { activeHeadline, hero, heroHeadlines, packages, services } from "@/data/content";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { HandArrow } from "@/components/ui/Scribble";
import { SplitText } from "@/components/ui/SplitText";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroStack } from "./HeroStack";

const fromPrice = Math.min(...packages.map((p) => p.price));

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]">
      <HeroBackdrop />

      <div className="wrap relative flex flex-1 flex-col justify-center pb-12 pt-10 sm:pt-14 lg:pb-16">
        <Reveal onLoad afterIntro y={24} className="mb-10 flex items-center justify-between gap-6 lg:mb-14">
          <p className="meta flex items-center gap-3 opacity-80">
            <span aria-hidden="true" className="inline-block size-1.5 bg-acid" />
            {hero.eyebrow}
          </p>
          <p className="meta hidden opacity-70 sm:block">Fixed prices from {formatPrice(fromPrice)}</p>
        </Reveal>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SplitText
              as="h1"
              trigger="load"
              afterIntro
              parts={heroHeadlines[activeHeadline]}
              className="display-xl max-w-[11ch] -ml-[0.04em] lg:text-[clamp(4rem,7.6vw,9.25rem)]"
            />

            <Reveal onLoad rise afterIntro delay={0.35} y={24} className="mt-10 max-w-lg lg:mt-12">
              <p className="text-[1.1rem] leading-relaxed opacity-80 md:text-[1.2rem]">{hero.subline}</p>
            </Reveal>

            <Reveal onLoad afterIntro delay={0.5} y={24} className="relative mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              </Magnetic>
              <Magnetic>
                <Button href={hero.secondaryCta.href} variant="outline">
                  {hero.secondaryCta.label}
                </Button>
              </Magnetic>
              <span className="pointer-events-none ml-2 hidden items-center gap-1 text-acid xl:flex">
                <HandArrow className="h-9 w-11 -scale-x-100 rotate-[200deg]" delay={1} afterIntro />
                <span className="accent-word -rotate-3 text-lg">{hero.note.toLowerCase()}</span>
              </span>
            </Reveal>
          </div>

          <HeroStack className="mx-auto aspect-[1/0.95] w-full max-w-[34rem] lg:col-span-5 lg:max-w-none" />
        </div>
      </div>

      <Reveal onLoad afterIntro delay={0.8} y={16} className="relative border-t border-paper/10">
        <nav aria-label="Services" className="wrap">
          <ul className="meta flex items-center gap-x-6 overflow-x-auto whitespace-nowrap py-4 [scrollbar-width:none]">
            <li aria-hidden="true" className="text-acid">What we do</li>
            {services.map((s) => (
              <li key={s.slug} className="flex items-center gap-6">
                <span aria-hidden="true" className="h-px w-4 bg-current opacity-40" />
                <Link href={`/services#${s.slug}`} className="opacity-75 transition-opacity hover:text-acid hover:opacity-100">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Reveal>
    </section>
  );
}

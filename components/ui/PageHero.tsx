import type { ReactNode } from "react";
import type { HeadlinePart } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SplitText } from "./SplitText";

type Props = { label: string; heading: HeadlinePart[]; intro: string; aside?: ReactNode };

/** Inner-page opener: margin label, oversized heading, intro set off to the right. */
export function PageHero({ label, heading, intro, aside }: Props) {
  return (
    <section className="wrap pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+7rem)]">
      <SectionLabel label={label} className="mb-8 md:mb-12" />
      <SplitText as="h1" trigger="load" delay={0.15} afterIntro parts={heading} className="display-xl max-w-[13ch] -ml-[0.04em]" />
      <Reveal onLoad rise delay={0.55} afterIntro y={20} className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
        <p className="max-w-lg text-[1.1rem] leading-relaxed opacity-75 md:col-span-5 md:col-start-6 md:text-[1.2rem]">{intro}</p>
        {aside && <div className="md:col-span-3 md:col-start-10">{aside}</div>}
      </Reveal>
    </section>
  );
}

import { about, seo } from "@/data/content";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { HowWeWork, Principles, Story, Team, Tools } from "@/components/sections/about/AboutSections";
import { ClosingCta } from "@/components/sections/home/ClosingCta";

export const metadata = pageMeta({ ...seo.about, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHero label={about.label} heading={about.heading} intro={about.intro} />
      <Story />
      <HowWeWork />
      <Principles />
      <Tools />
      <Team />
      <ClosingCta />
    </>
  );
}

import { seo } from "@/data/content";
import { pageMeta } from "@/lib/metadata";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { Hero } from "@/components/sections/home/Hero";
import { PricingTeaser } from "@/components/sections/home/PricingTeaser";
import { Process } from "@/components/sections/home/Process";
import { Proof } from "@/components/sections/home/Proof";
import { ServicesIndex } from "@/components/sections/home/ServicesIndex";
import { Standards } from "@/components/sections/home/Standards";
import { TechStrip } from "@/components/sections/home/TechStrip";

export const metadata = pageMeta({ ...seo.home, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesIndex />
      <TechStrip />
      <Standards />
      <Process />
      <PricingTeaser />
      <Proof />
      <ClosingCta />
    </>
  );
}

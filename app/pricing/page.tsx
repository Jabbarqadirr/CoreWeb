import { pricingPage, seo } from "@/data/content";
import { pageMeta } from "@/lib/metadata";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Comparison } from "@/components/sections/pricing/Comparison";
import { Packages } from "@/components/sections/pricing/Packages";
import { Faq } from "@/components/sections/services/Faq";

export const metadata = pageMeta({ ...seo.pricing, path: "/pricing" });

export default function PricingPage() {
  return (
    <>
      <PageHero label={pricingPage.label} heading={pricingPage.heading} intro={pricingPage.intro} />
      <Packages />
      <Comparison />
      <section aria-label="Custom quote" className="wrap pb-[var(--section)]">
        <Reveal className="grid items-end gap-10 border-t border-paper/10 pt-16 md:grid-cols-12">
          <p className="display-md md:col-span-8">
            {pricingPage.customLine.split("?")[0]}?{" "}
            <span className="opacity-50">{pricingPage.customLine.split("?").slice(1).join("?").trim()}</span>
          </p>
          <div className="md:col-span-4 md:justify-self-end">
            <Magnetic>
              <Button href={pricingPage.customCta.href}>{pricingPage.customCta.label}</Button>
            </Magnetic>
          </div>
        </Reveal>
      </section>
      <Faq />
    </>
  );
}

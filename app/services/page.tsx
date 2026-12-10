import Link from "next/link";
import { seo, services, servicesPage } from "@/data/content";
import { pad } from "@/lib/format";
import { pageMeta } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { Extras } from "@/components/sections/services/Extras";
import { Faq } from "@/components/sections/services/Faq";
import { ServiceBlocks } from "@/components/sections/services/ServiceBlocks";
import { ClosingCta } from "@/components/sections/home/ClosingCta";

export const metadata = pageMeta({ ...seo.services, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label={servicesPage.label}
        heading={servicesPage.heading}
        intro={servicesPage.intro}
        aside={
          <nav aria-label="Jump to a service">
            <ol className="space-y-1.5">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link href={`#${s.slug}`} className="group flex gap-3 text-[0.95rem]">
                    <span className="meta pt-[0.2em] opacity-70">{pad(i + 1)}</span>
                    <span className="opacity-80 underline-offset-4 transition-opacity group-hover:underline group-hover:opacity-100">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        }
      />
      <ServiceBlocks />
      <Extras />
      <Faq />
      <ClosingCta />
    </>
  );
}

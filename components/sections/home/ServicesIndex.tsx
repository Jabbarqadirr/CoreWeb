import type { ReactNode } from "react";
import Link from "next/link";
import { services, servicesIntro } from "@/data/content";
import { pad } from "@/lib/format";
import { ArrowGlyph } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { LandingMock, MapMock, PostGridMock, SeoMock, SiteMock, StoreMock } from "@/components/sections/services/Mockups";
import { ServicesPreview } from "./ServicesPreview";

const previews: Record<string, ReactNode> = {
  "website-design": <SiteMock />,
  seo: <SeoMock />,
  "gmb-setup": <MapMock />,
  "social-media": <div className="mx-auto w-[70%]"><PostGridMock /></div>,
  ecommerce: <StoreMock />,
  "landing-page": <LandingMock />,
};

/** Numbered list. Detail opens on hover/focus; always open on touch screens. */
export function ServicesIndex() {
  return (
    <section className="section-y wrap defer-paint" aria-labelledby="services-index">
      <SectionHead index={1} label={servicesIntro.label} heading={servicesIntro.heading} body={servicesIntro.body} id="services-index" />

      <ServicesPreview previews={services.map((s) => previews[s.slug])} labels={services.map((s) => s.title)}>
      <ol className="mt-16 border-t hairline md:mt-24">
        {services.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 0.04} y={20} className="border-b hairline">
            <div data-index={i}>
            <Link
              href={`/services#${s.slug}`}
              className="group relative grid grid-cols-[2.75rem_1fr_auto] gap-x-4 py-7 outline-offset-[-2px] sm:grid-cols-[5rem_1fr_auto] md:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:items-baseline md:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-paper/[0.035] transition-transform duration-700 ease-house group-hover:scale-y-100"
              />
              <span className="meta relative pt-[0.55em] opacity-70 transition-colors duration-500 group-hover:text-acid group-hover:opacity-100 md:pt-0">
                {pad(i + 1)}
              </span>
              <span className="display-md relative transition-transform duration-700 ease-house group-hover:translate-x-3">
                {s.title}
              </span>
              <span className="relative col-start-2 mt-3 text-[1rem] opacity-60 md:col-start-3 md:mt-0">{s.summary}</span>
              <ArrowGlyph className="relative col-start-3 row-start-1 mt-[0.55em] size-5 opacity-60 transition-opacity group-hover:opacity-100 md:col-start-4 md:mt-0" />

              <span className="relative col-span-2 col-start-2 grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-house group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] md:col-span-2 md:col-start-3 [@media(hover:none)]:grid-rows-[1fr]">
                <span className="overflow-hidden">
                  <span className="flex flex-col gap-2 pt-4 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="max-w-md text-[0.95rem] opacity-80">{s.detail}</span>
                    <span className="meta shrink-0 opacity-70">{s.timeline.split(".")[0]}</span>
                  </span>
                </span>
              </span>
            </Link>
            </div>
          </Reveal>
        ))}
      </ol>
      </ServicesPreview>
    </section>
  );
}

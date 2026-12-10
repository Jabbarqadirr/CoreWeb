"use client";

import { useEffect, useRef } from "react";
import { workProcess } from "@/data/content";
import { isLowPower } from "@/lib/device";
import { pad } from "@/lib/format";
import { SectionHead } from "@/components/ui/SectionHead";
import { useLenis } from "@/components/layout/SmoothScroll";

/**
 * Desktop (motion allowed): the section pins and the steps slide sideways.
 * Everywhere else: a plain vertical list.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const lenis = useLenis();

  useEffect(() => {
    const query = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
    if (!section.current || !track.current || isLowPower() || !window.matchMedia(query).matches) return;
    let cleanup = () => {};
    let cancelled = false;

    // GSAP is only downloaded where the pinned sequence actually runs.
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const onScroll = () => ScrollTrigger.update();
      lenis?.on("scroll", onScroll);
      const mm = gsap.matchMedia();
      mm.add(query, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - el.clientWidth;
        gsap.to(el.children, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      });
      cleanup = () => {
        lenis?.off("scroll", onScroll);
        mm.revert();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [lenis]);

  return (
    <section ref={section} aria-labelledby="process-heading" className="relative flex flex-col justify-center overflow-hidden py-[var(--section)] lg:min-h-[100svh] lg:py-24">
      <div className="wrap">
        <SectionHead id="process-heading" index={3} label={workProcess.label} heading={workProcess.heading} />
      </div>

      <ol
        ref={track}
        className="wrap mt-16 grid gap-0 lg:mt-20 lg:flex lg:max-w-none lg:gap-0 lg:pr-[20vw]"
      >
        {workProcess.steps.map((step, i) => (
          <li
            key={step.title}
            className="relative grid grid-cols-[auto_1fr] gap-x-6 border-t hairline py-10 lg:block lg:w-[38vw] lg:max-w-[34rem] lg:shrink-0 lg:border-l lg:border-t-0 lg:px-10 lg:py-4 xl:w-[32vw]"
          >
            <svg aria-hidden="true" viewBox="0 0 130 96" className="h-[clamp(3rem,7vw,7.25rem)] w-auto overflow-visible">
              <text x="0" y="88" fill="none" stroke="rgba(238,234,226,0.3)" strokeWidth="1.2" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 118, letterSpacing: "-0.05em" }}>
                {pad(i + 1)}
              </text>
            </svg>
            <div className="lg:mt-14">
              <p className="meta mb-3 text-acid">{step.when}</p>
              <h3 className="display-md">{step.title}</h3>
              <p className="mt-5 max-w-sm text-[1.02rem] opacity-70">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="wrap mt-12 hidden lg:block" aria-hidden="true">
        <div className="h-px w-full bg-paper/10">
          <div ref={bar} className="h-px w-full origin-left scale-x-0 bg-acid" />
        </div>
      </div>
    </section>
  );
}

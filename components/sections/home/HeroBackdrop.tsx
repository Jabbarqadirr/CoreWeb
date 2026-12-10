"use client";

import dynamic from "next/dynamic";
import { useMediaQuery, useRichMotion } from "@/lib/device";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

/** Canvas on capable desktops; a static dot pattern everywhere else. */
export function HeroBackdrop() {
  const rich = useRichMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_65%_45%,#000_30%,transparent_80%)]">
      {rich && wide ? (
        <HeroCanvas />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(rgba(238,234,226,0.16)_1px,transparent_1.2px)] bg-[size:30px_30px]" />
      )}
    </div>
  );
}

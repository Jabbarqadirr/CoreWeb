"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { hasFinePointer, isLowPower, prefersReducedMotion } from "@/lib/device";

const LenisContext = createContext<Lenis | null>(null);

/** Access the Lenis instance (null when smooth scroll is off). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scroll for desktop mouse/trackpad users only. Touch devices,
 * reduced-motion users and low-power devices keep native scrolling, and never download Lenis.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstRoute = useRef(true);

  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer() || isLowPower()) return;
    let instance: Lenis | null = null;
    let cancelled = false;
    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      instance = new LenisClass({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        autoRaf: true,
        anchors: { offset: -88 },
      });
      lenisRef.current = instance;
      setLenis(instance);
    });
    return () => {
      cancelled = true;
      instance?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // New route: start at the top (or at the #hash). The first load is left to the browser.
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const id = requestAnimationFrame(() => {
      const lenis = lenisRef.current;
      const hash = window.location.hash;
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -88, immediate: true, force: true });
        else target.scrollIntoView();
      } else if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

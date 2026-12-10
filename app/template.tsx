"use client";

import { useEffect, useState, type ReactNode } from "react";

let hasMounted = false;

/**
 * Re-mounts on every navigation. On route changes an ink curtain lifts off the
 * new page while it rises into place; the very first load is handled by the Loader.
 * The keyframes live in globals.css and switch off under reduced motion.
 */
export default function Template({ children }: { children: ReactNode }) {
  // False on the server and on first hydration, true for every later navigation.
  const [animate] = useState(() => hasMounted);
  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!animate) return <>{children}</>;

  return (
    <>
      <div aria-hidden="true" className="route-curtain pointer-events-none fixed inset-0 z-[58] bg-[#1b1a16]" />
      <div className="route-enter">{children}</div>
    </>
  );
}

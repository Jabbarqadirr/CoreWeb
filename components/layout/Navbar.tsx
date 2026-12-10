"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { business, nav } from "@/data/content";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";
import { usePresence } from "@/lib/usePresence";
import { waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { useLenis } from "./SmoothScroll";

const MENU_EXIT_MS = 700;

export function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(open);
  const menu = usePresence(open, MENU_EXIT_MS);

  // Close the menu when the route changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setHidden(false);
  }

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Hide on scroll down, return on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!openRef.current) {
        if (y > last && y > 140) setHidden(true);
        else if (y < last - 4) setHidden(false);
      }
      last = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Lock scroll + Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="meta fixed left-4 top-3 z-[80] -translate-y-20 rounded-full bg-acid px-4 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-transform duration-[600ms] ease-house",
          hidden && "-translate-y-[110%]",
        )}
      >
        <div
          className={cn(
            "mx-auto border transition-[max-width,margin,background-color,border-color,border-radius,box-shadow] duration-700 ease-house",
            scrolled && !open
              ? "mt-2.5 max-w-[min(72rem,calc(100%-1.25rem))] rounded-full border-paper/10 bg-[#1a1915]/80 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
              : "mt-0 max-w-full rounded-none border-transparent",
          )}
        >
          <nav aria-label="Main" className={cn("wrap grid grid-cols-[1fr_auto] items-center gap-6 transition-[height,padding] duration-700 ease-house lg:grid-cols-[1fr_auto_1fr]", scrolled && !open ? "h-14 !px-3 sm:!px-4" : "h-[var(--header-h)]")}>
            <Logo className="relative z-[2]" priority />

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative block px-4 py-2 text-[0.95rem]"
                  >
                    <span className={cn("transition-opacity duration-300", isActive(item.href) ? "opacity-100" : "opacity-70 group-hover:opacity-100")}>
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute bottom-1 left-4 right-4 h-px origin-left bg-acid transition-transform duration-500 ease-house",
                        isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-end gap-3">
              <span className="hidden sm:block">
                <Button href="/contact" className="!px-5 !py-3 text-sm">
                  Get a Quote
                </Button>
              </span>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="relative z-[2] -mr-2 flex size-11 items-center justify-center lg:hidden"
              >
                <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                <span aria-hidden="true" className="relative block h-3 w-7">
                  <i className={cn("absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-house", open && "translate-y-[5.25px] rotate-45")} />
                  <i className={cn("absolute bottom-0 right-0 h-[1.5px] bg-current transition-all duration-500 ease-house", open ? "w-full -translate-y-[5.25px] -rotate-45" : "w-4")} />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {menu.mounted && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-open={menu.visible || undefined}
          className="group/menu fixed inset-0 z-[55] flex flex-col bg-ink pt-[var(--header-h)] transition-[clip-path] duration-700 ease-house [clip-path:inset(0_0_100%_0)] data-[open]:[clip-path:inset(0_0_0%_0)] lg:hidden"
        >
          <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-between pb-10 pt-8">
            <ul className="space-y-1">
              {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <div
                    style={{ "--i": i } as CSSProperties}
                    className="translate-y-full transition-transform duration-700 ease-house [transition-delay:calc(150ms+var(--i)*50ms)] group-data-[open]/menu:translate-y-0"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex items-baseline gap-4 py-1"
                    >
                      <span className="meta opacity-70">{pad(i + 1)}</span>
                      <span className={cn("display-lg", pathname === item.href && "accent-word text-acid")}>{item.label}</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-6 border-t border-paper/10 pt-6 opacity-0 transition-opacity duration-500 [transition-delay:450ms] group-data-[open]/menu:opacity-100">
              <div className="meta space-y-1 opacity-80">
                <a href={`mailto:${business.email}`} className="block normal-case tracking-normal">{business.email}</a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="block">WhatsApp {business.whatsappDisplay}</a>
              </div>
              <Button href="/contact" className="w-full justify-between">Get a Quote</Button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

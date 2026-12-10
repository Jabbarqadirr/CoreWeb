import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "text";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  arrow?: boolean;
  ariaLabel?: string;
};

const styles: Record<Variant, string> = {
  solid:
    "bg-acid text-ink hover:bg-paper px-6 py-3.5 sm:px-7 sm:py-4",
  outline:
    "border border-current/30 hover:border-current hover:bg-current/[0.06] px-6 py-3.5 sm:px-7 sm:py-4",
  text: "underline-offset-[6px] decoration-1 hover:underline px-0 py-1",
};

export function Button({ href, children, variant = "solid", className, external, arrow = true, ariaLabel }: Props) {
  const cls = cn(
    "group inline-flex items-center gap-3 rounded-full text-[0.95rem] font-medium leading-none",
    "transition-[background-color,border-color,color,transform] duration-500 ease-house active:scale-[0.97]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowGlyph />}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-block h-[1em] w-[1em] overflow-hidden", className)}>
      <svg viewBox="0 0 16 16" className="absolute inset-0 h-full w-full transition-transform duration-500 ease-house group-hover:translate-x-full group-hover:-translate-y-full">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <svg viewBox="0 0 16 16" className="absolute inset-0 h-full w-full -translate-x-full translate-y-full transition-transform duration-500 ease-house group-hover:translate-x-0 group-hover:translate-y-0">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

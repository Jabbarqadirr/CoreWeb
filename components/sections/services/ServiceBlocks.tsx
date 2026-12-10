import Link from "next/link";
import type { ReactNode } from "react";
import { services, type Service } from "@/data/content";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";
import { ArrowGlyph } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { LandingMock, MapMock, PostGridMock, SeoMock, SiteMock, StoreMock } from "./Mockups";

/* ---------- shared pieces ---------- */

function Kicker({ n, className }: { n: number; className?: string }) {
  return (
    <p className={cn("meta flex items-center gap-3 opacity-70", className)}>
      <span>{pad(n)} / {pad(services.length)}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>Service</span>
    </p>
  );
}

function Title({ s, className }: { s: Service; className?: string }) {
  return <SplitText parts={s.title} className={cn("display-lg", className)} />;
}

function WhoFor({ s, className }: { s: Service; className?: string }) {
  return (
    <p className={cn("max-w-xs text-[0.95rem]", className)}>
      <span className="accent-word mr-2 text-[1.25rem] text-acid">for</span>
      <span className="opacity-75">{s.whoFor}</span>
    </p>
  );
}

function Included({ s, className, columns = false }: { s: Service; className?: string; columns?: boolean }) {
  return (
    <div className={className}>
      <h3 className="meta mb-4 opacity-70">What&apos;s included</h3>
      <ul className={cn("border-t hairline", columns && "sm:grid sm:grid-cols-2 sm:gap-x-8")}>
        {s.included.map((item, i) => (
          <li key={item} className="flex gap-4 border-b hairline py-3.5 text-[1rem]">
            <span className="meta pt-1 opacity-70">{String.fromCharCode(97 + i)}.</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Timeline({ s, className }: { s: Service; className?: string }) {
  return (
    <p className={cn("flex items-baseline gap-3", className)}>
      <span className="meta shrink-0 opacity-70">Typical timeline</span>
      <span className="font-display text-lg font-medium tracking-[-0.02em]">{s.timeline}</span>
    </p>
  );
}

function AskLink({ s, className }: { s: Service; className?: string }) {
  return (
    <Link href="/contact" className={cn("group inline-flex items-center gap-2 text-[0.95rem] underline decoration-1 underline-offset-[6px]", className)}>
      Ask about {s.title.toLowerCase()} <ArrowGlyph />
    </Link>
  );
}

function Block({ s, children, className }: { s: Service; children: ReactNode; className?: string }) {
  return (
    <section id={s.slug} aria-label={s.title} className={cn("scroll-mt-24", className)}>
      {children}
    </section>
  );
}

/* ---------- six layouts ---------- */

/** 01: copy left, browser mock bleeding off the right edge. */
function WebsiteDesign({ s }: { s: Service }) {
  return (
    <Block s={s} className="section-y overflow-hidden">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker n={1} className="mb-8" />
          <Title s={s} />
          <p className="mt-8 max-w-md text-[1.08rem] opacity-80">{s.whatItIs}</p>
          <WhoFor s={s} className="mt-6" />
          <Included s={s} className="mt-10" />
          <Timeline s={s} className="mt-8" />
          <AskLink s={s} className="mt-8" />
        </div>
        <Parallax amount={40} className="lg:col-span-7 lg:-mr-[12vw]">
          <SiteMock />
        </Parallax>
      </div>
    </Block>
  );
}

/** 02: mock left, copy right, title set large across the top. */
function Seo({ s }: { s: Service }) {
  return (
    <Block s={s} className="section-y overflow-x-clip border-t border-paper/10">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title s={s} className="text-[clamp(4rem,14vw,13rem)]" />
          <Kicker n={2} />
        </div>
        <div className="mt-16 grid gap-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <SeoMock />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-[1.08rem] opacity-80">{s.whatItIs}</p>
            <WhoFor s={s} className="mt-6" />
            <Included s={s} className="mt-10" />
            <Timeline s={s} className="mt-8" />
            <AskLink s={s} className="mt-8" />
          </div>
        </div>
      </div>
    </Block>
  );
}

/** 03: paper band, three columns: title, list, map. */
function Gmb({ s }: { s: Service }) {
  return (
    <Block s={s} className="on-paper section-y">
      <div className="wrap">
        <Kicker n={3} className="mb-10" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Title s={s} />
            <p className="mt-8 opacity-80">{s.whatItIs}</p>
            <p className="mt-6 max-w-xs text-[0.95rem]">
              <span className="accent-word mr-2 text-[1.25rem]">for</span>
              <span className="opacity-75">{s.whoFor}</span>
            </p>
          </div>
          <div className="lg:col-span-3">
            <Included s={s} />
            <Timeline s={s} className="mt-8 flex-col gap-1" />
            <AskLink s={s} className="mt-8" />
          </div>
          <Reveal className="lg:col-span-5">
            <MapMock />
          </Reveal>
        </div>
      </div>
    </Block>
  );
}

/** 04: post grid left and offset down, copy sticky on the right. */
function Social({ s }: { s: Service }) {
  return (
    <Block s={s} className="section-y">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-6 lg:pt-40">
          <Parallax amount={50}>
            <PostGridMock />
          </Parallax>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-28">
            <Kicker n={4} className="mb-8" />
            <Title s={s} className="lg:text-[clamp(3rem,5.4vw,6.25rem)]" />
            <p className="mt-8 text-[1.08rem] opacity-80">{s.whatItIs}</p>
            <WhoFor s={s} className="mt-6" />
            <Included s={s} className="mt-10" />
            <Timeline s={s} className="mt-8" />
            <AskLink s={s} className="mt-8" />
          </div>
        </div>
      </div>
    </Block>
  );
}

/** 05: centred title, store mock full width, list in two columns underneath. */
function Ecommerce({ s }: { s: Service }) {
  return (
    <Block s={s} className="section-y border-t border-paper/10">
      <div className="wrap">
        <div className="mx-auto max-w-4xl text-center">
          <Kicker n={5} className="mb-8 justify-center" />
          <Title s={s} className="mx-auto" />
          <p className="mx-auto mt-8 max-w-xl text-[1.08rem] opacity-80">{s.whatItIs}</p>
        </div>
        <Reveal className="mx-auto mt-16 max-w-4xl">
          <StoreMock />
        </Reveal>
        <div className="mx-auto mt-16 grid max-w-4xl gap-10 md:grid-cols-[1fr_2fr]">
          <div className="space-y-6">
            <WhoFor s={s} />
            <Timeline s={s} className="flex-col gap-1" />
          </div>
          <div>
            <Included s={s} columns />
            <AskLink s={s} className="mt-8" />
          </div>
        </div>
      </div>
    </Block>
  );
}

/** 06: phone-width page drifting on the left, copy in a narrow right column. */
function Landing({ s }: { s: Service }) {
  return (
    <Block s={s} className="section-y border-t border-paper/10">
      <div className="wrap grid items-center gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-5 md:col-start-2">
          <LandingMock />
        </Reveal>
        <div className="md:col-span-5 md:col-start-8">
          <Kicker n={6} className="mb-8" />
          <Title s={s} />
          <p className="mt-8 text-[1.08rem] opacity-80">{s.whatItIs}</p>
          <WhoFor s={s} className="mt-6" />
          <Included s={s} className="mt-10" />
          <Timeline s={s} className="mt-8" />
          <AskLink s={s} className="mt-8" />
        </div>
      </div>
    </Block>
  );
}

const layouts: Record<string, (p: { s: Service }) => ReactNode> = {
  "website-design": WebsiteDesign,
  seo: Seo,
  "gmb-setup": Gmb,
  "social-media": Social,
  ecommerce: Ecommerce,
  "landing-page": Landing,
};

export function ServiceBlocks() {
  return (
    <>
      {services.map((s) => {
        const Layout = layouts[s.slug] ?? WebsiteDesign;
        return <Layout key={s.slug} s={s} />;
      })}
    </>
  );
}

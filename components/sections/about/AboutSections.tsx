import Image from "next/image";
import { about } from "@/data/content";
import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HandUnderline } from "@/components/ui/Scribble";

export function Story() {
  const [first, ...rest] = about.story;
  return (
    <section aria-label="Our story" className="wrap grid gap-10 pb-[var(--section)] md:grid-cols-12">
      <aside className="md:col-span-3">
        <p className="accent-word max-w-[12rem] -rotate-2 text-xl text-acid md:sticky md:top-28">
          the short version, no origin myth
        </p>
      </aside>
      <div className="md:col-span-7 md:col-start-5">
        <Reveal rise>
          <p className="display-sm">{first}</p>
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={i} delay={0.05}>
            <p className="mt-8 text-[1.1rem] leading-relaxed opacity-75">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function HowWeWork() {
  return (
    <section aria-labelledby="how-heading" className="defer-paint border-t border-paper/10">
      <div className="wrap grid gap-10 py-[var(--section)] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index={1} label={about.howWeWork.label} />
          <h2 id="how-heading" className="sr-only">{about.howWeWork.label}</h2>
          <Parallax amount={30} className="mt-10 hidden lg:block">
            <StackComposition />
          </Parallax>
        </div>
        <ol className="grid border-t hairline sm:grid-cols-2 lg:col-span-8 lg:border-t-0">
          {about.howWeWork.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.06}
              className={cn(
                "border-b hairline py-10 sm:px-8",
                i % 2 === 0 ? "sm:border-r sm:pl-0" : "",
                i < 2 && "lg:border-t",
              )}
            >
              <p className="meta opacity-70">{pad(i + 1)}</p>
              <h3 className="display-sm mt-6">{item.title}</h3>
              <p className="mt-4 max-w-sm opacity-70">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Three offset frames: scope, staging, handover. */
function StackComposition() {
  const frames = [
    { label: "scope.pdf", cls: "rotate-[-4deg]" },
    { label: "staging link", cls: "translate-x-10 translate-y-10 rotate-[2deg]" },
    { label: "handover", cls: "translate-x-20 translate-y-20 rotate-[-1deg] bg-acid text-ink" },
  ];
  return (
    <div aria-hidden="true" className="relative h-64 w-56">
      {frames.map((f) => (
        <div key={f.label} className={cn("absolute inset-x-0 top-0 h-40 rounded-lg border border-paper/20 bg-[#1a1915] p-4", f.cls)}>
          <p className="meta opacity-70">{f.label}</p>
          <div className="mt-6 space-y-2 opacity-40">
            <i className="block h-1.5 w-[80%] rounded-full bg-current" />
            <i className="block h-1.5 w-[60%] rounded-full bg-current" />
            <i className="block h-1.5 w-[70%] rounded-full bg-current" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Principles() {
  return (
    <section aria-labelledby="principles-heading" className="on-paper section-y defer-paint">
      <div className="wrap">
        <SectionHead id="principles-heading" index={2} label={about.principles.label} heading={about.principles.heading} />
        <ol className="mt-16 md:mt-24">
          {about.principles.items.map((p, i) => (
            <Reveal as="li" key={p.title} className="grid gap-4 border-t border-ink/15 py-10 md:grid-cols-12 md:gap-8 md:py-14">
              <svg aria-hidden="true" viewBox="0 0 100 60" className="h-12 w-auto overflow-visible md:col-span-2">
                <text x="0" y="52" fill="none" stroke="rgba(19,17,16,0.4)" strokeWidth="1" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 64, letterSpacing: "-0.05em" }}>
                  {pad(i + 1)}
                </text>
              </svg>
              <h3 className="display-md relative w-fit md:col-span-5">
                {p.title}
                {i === 0 && <HandUnderline className="-bottom-3 h-4" />}
              </h3>
              <p className="max-w-md text-[1.05rem] opacity-75 md:col-span-4 md:col-start-9">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section aria-labelledby="tools-heading" className="section-y wrap defer-paint">
      <SectionHead id="tools-heading" index={3} label={about.tools.label} heading={about.tools.heading} size="md" />
      <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
        {about.tools.groups.map((g, i) => (
          <Reveal key={g.name} delay={i * 0.05} className="bg-ink p-6 sm:p-8">
            <h3 className="meta text-acid">{g.name}</h3>
            <ul className="mt-6 space-y-2.5">
              {g.items.map((t) => (
                <li key={t} className="font-display text-lg tracking-[-0.01em]">{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Team() {
  const members = about.team.members;
  if (members.length === 0) return null;
  return (
    <section aria-labelledby="team-heading" className="section-y wrap defer-paint border-t border-paper/10">
      <SectionHead id="team-heading" index={4} label={about.team.label} heading={about.team.heading} size="md" />
      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m, i) => (
          <Reveal as="li" key={m.role} delay={i * 0.08} className={cn(i % 2 === 1 && "lg:mt-16")}>
            <article>
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-paper/10 bg-[#1a1915]">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name ?? m.role} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <RolePlaceholder index={i} />
                )}
              </div>
              {m.name && <p className="meta mt-5 opacity-70">{m.role}</p>}
              <h3 className={m.name ? "display-sm mt-1" : "display-sm mt-5"}>{m.name ?? m.role}</h3>
              <p className="mt-3 max-w-sm opacity-70">{m.bio}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** Shown until a real photo is added. Deliberately abstract, never a fake face. */
function RolePlaceholder({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(238,234,226,0.12)_1px,transparent_1.2px)] bg-[size:22px_22px]" />
      <div className={cn("relative size-[38%] border-[10px] border-paper/80 border-r-transparent", index % 2 === 1 && "rotate-90")}>
        <i className="absolute left-1/2 top-1/2 block size-[34%] -translate-x-1/3 -translate-y-1/2 bg-acid" />
      </div>
      <p className="meta absolute bottom-4 left-4 opacity-70">Photo coming soon</p>
    </div>
  );
}

import { extras } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { ChatMock, DashboardMock } from "./Mockups";

export function Extras() {
  const [dash, bot] = extras.items;
  return (
    <section aria-labelledby="extras-heading" className="section-y defer-paint border-t border-paper/10">
      <div className="wrap">
        <SectionHead id="extras-heading" label={extras.label} heading={extras.heading} size="md" />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-0">
          <article className="lg:col-span-7 lg:border-r lg:border-paper/10 lg:pr-12">
            <Reveal>
              <DashboardMock />
            </Reveal>
            <ExtraCopy item={dash} />
          </article>
          <article className="lg:col-span-5 lg:pl-12 lg:pt-32">
            <Reveal>
              <ChatMock />
            </Reveal>
            <ExtraCopy item={bot} />
          </article>
        </div>
      </div>
    </section>
  );
}

function ExtraCopy({ item }: { item: (typeof extras.items)[number] }) {
  return (
    <div className="mt-10">
      <h3 className="display-sm">{item.title}</h3>
      <p className="mt-4 max-w-lg opacity-75">{item.body}</p>
      <ul className="meta mt-6 flex flex-wrap gap-2 normal-case tracking-normal">
        {item.points.map((p) => (
          <li key={p} className="rounded-full border border-paper/15 px-3 py-1.5 opacity-80">{p}</li>
        ))}
      </ul>
    </div>
  );
}

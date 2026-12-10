import { techStrip } from "@/data/content";
import { Marquee } from "@/components/ui/Marquee";

export function TechStrip() {
  return (
    <section aria-label="What we build with" className="border-y border-paper/10 py-7 md:py-10">
      <p className="sr-only">{techStrip.join(", ")}</p>
      <div aria-hidden="true">
        <Marquee items={techStrip} className="display-md opacity-90" speed={55} />
      </div>
    </section>
  );
}

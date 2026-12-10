import { faq } from "@/data/content";
import { Accordion } from "@/components/ui/Accordion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitText } from "@/components/ui/SplitText";

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="on-paper section-y defer-paint">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel label={faq.label} className="mb-6" />
            <SplitText id="faq-heading" parts={faq.heading} className="display-md max-w-[12ch]" />
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}

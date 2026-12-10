import { contact, seo } from "@/data/content";
import { pageMeta } from "@/lib/metadata";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { ContactDetails } from "@/components/sections/contact/ContactDetails";
import { ContactForm } from "@/components/sections/contact/ContactForm";

export const metadata = pageMeta({ ...seo.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <section className="wrap pb-[var(--section)] pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+7rem)]">
      <SectionLabel label={contact.label} className="mb-8 md:mb-12" />
      <SplitText as="h1" trigger="load" delay={0.15} afterIntro parts={contact.heading} className="display-xl max-w-[12ch] -ml-[0.04em]" />
      <Reveal onLoad rise afterIntro delay={0.4} className="mt-10 max-w-xl">
        <p className="text-[1.1rem] leading-relaxed opacity-75 md:text-[1.2rem]">{contact.intro}</p>
      </Reveal>

      <div className="mt-20 grid gap-20 lg:grid-cols-12 lg:gap-10">
        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
        <div className="lg:col-span-4 lg:col-start-9">
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}

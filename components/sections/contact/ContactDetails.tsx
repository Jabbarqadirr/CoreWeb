import { business, whatsappMessages } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

const next = [
  "We read it and reply within one working day.",
  "A short call or chat to fill in the gaps.",
  "A written scope and fixed price. No obligation.",
];

export function ContactDetails() {
  return (
    <aside className="space-y-12 lg:sticky lg:top-28">
      <dl className="space-y-8">
        <div>
          <dt className="meta opacity-70">Email</dt>
          <dd className="mt-2">
            <a href={`mailto:${business.email}`} className="display-sm break-all underline decoration-paper/25 decoration-1 underline-offset-[6px] transition-colors hover:decoration-acid">
              {business.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="meta opacity-70">WhatsApp</dt>
          <dd className="mt-2">
            <a href={`tel:+${business.whatsapp}`} className="display-sm underline decoration-paper/25 decoration-1 underline-offset-[6px] transition-colors hover:decoration-acid">
              {business.whatsappDisplay}
            </a>
          </dd>
        </div>
      </dl>

      <Magnetic>
        <Button href={waLink(whatsappMessages.default)} external>
          Chat on WhatsApp
        </Button>
      </Magnetic>

      <div className="border-t border-paper/10 pt-8">
        <h2 className="meta opacity-70">What happens next</h2>
        <ol className="mt-5 space-y-4">
          {next.map((step, i) => (
            <li key={step} className="flex gap-4 text-[0.98rem]">
              <span className="meta pt-1 text-acid">{i + 1}.</span>
              <span className="opacity-80">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}

import { proof } from "@/data/content";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

/**
 * Renders only when real testimonials or numbers exist in content.ts.
 * In development, an empty section shows a TODO so it isn't forgotten.
 */
export function Proof() {
  const { testimonials, stats } = proof;
  const empty = testimonials.length === 0 && stats.length === 0;

  if (empty) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section className="wrap py-16">
        <div className="meta rounded-lg border border-dashed border-acid/60 p-6 text-acid">
          TODO (dev only): add real testimonials or stats to <code>proof</code> in data/content.ts. This section is hidden in production until you do.
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="proof-heading" className="section-y wrap">
      <SectionHead id="proof-heading" index={5} label={proof.label} heading={proof.heading} />

      {stats.length > 0 && (
        <dl className="mt-16 grid grid-cols-2 border-t hairline md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col border-b hairline py-8 pr-6">
              <dt className="meta order-2 mt-3 opacity-70">{s.label}</dt>
              <dd className="display-lg">
                <NumberTicker value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      )}

      {testimonials.length > 0 && (
        <ul className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.06} className={i % 2 === 1 ? "md:mt-24" : undefined}>
              <figure>
                <blockquote className="display-sm">
                  <span className="accent-word text-acid">“</span>
                  {t.quote}
                </blockquote>
                <figcaption className="meta mt-6 opacity-70">
                  {t.name}, {t.role}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  );
}

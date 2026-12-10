import { packages, pricingPage } from "@/data/content";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitText } from "@/components/ui/SplitText";

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <>
        <span aria-hidden="true" className="inline-block size-2.5 bg-acid" />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <span aria-hidden="true" className="opacity-30">–</span>
        <span className="sr-only">Not included</span>
      </>
    );
  return <span>{value}</span>;
}

export function Comparison() {
  const growthIndex = packages.findIndex((p) => p.recommended);
  return (
    <section aria-labelledby="compare-heading" className="wrap defer-paint pb-[var(--section)]">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <SplitText id="compare-heading" parts={pricingPage.comparisonHeading} className="display-md" />
        <SectionLabel label="Comparison" />
      </div>

      <div className="relative -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)]" tabIndex={0} role="region" aria-labelledby="compare-heading">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-paper/20">
              <th scope="col" className="meta w-[40%] py-4 pr-4 font-normal opacity-70">Feature</th>
              {packages.map((p, i) => (
                <th key={p.id} scope="col" className={cn("py-4 px-4 align-bottom", i === growthIndex && "bg-paper/[0.04]")}>
                  <span className="block font-display text-xl font-semibold tracking-[-0.02em]">{p.name}</span>
                  <span className="meta font-normal opacity-70">{formatPrice(p.price)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pricingPage.comparison.map((row) => (
              <tr key={row.feature} className="border-b border-paper/10 transition-colors hover:bg-paper/[0.025]">
                <th scope="row" className="py-4 pr-4 text-[0.98rem] font-normal opacity-80">{row.feature}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={cn("px-4 py-4 text-[0.95rem]", i === growthIndex && "bg-paper/[0.04]")}>
                    <Cell value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

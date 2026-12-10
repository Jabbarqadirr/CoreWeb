import { cn } from "@/lib/cn";
import { pad } from "@/lib/format";

type Props = { index?: number; label: string; className?: string };

/** Mono metadata label, e.g. "02 / Process". */
export function SectionLabel({ index, label, className }: Props) {
  return (
    <p className={cn("meta flex items-center gap-3 opacity-70", className)}>
      {index !== undefined && <span>{pad(index)}</span>}
      {index !== undefined && <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />}
      <span>{label}</span>
    </p>
  );
}

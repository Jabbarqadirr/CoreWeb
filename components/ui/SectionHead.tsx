import type { HeadlinePart } from "@/data/content";
import { cn } from "@/lib/cn";
import { SectionLabel } from "./SectionLabel";
import { SplitText } from "./SplitText";

type Props = {
  index?: number;
  label: string;
  heading: string | HeadlinePart[];
  body?: string;
  className?: string;
  size?: "lg" | "md";
  id?: string;
};

/** Asymmetric section header: label in the margin, heading across the rest. */
export function SectionHead({ index, label, heading, body, className, size = "lg", id }: Props) {
  return (
    <header className={cn("grid gap-6 md:grid-cols-12 md:gap-8", className)}>
      <SectionLabel index={index} label={label} className="md:col-span-3 md:pt-[0.9em]" />
      <div className="md:col-span-9">
        <SplitText id={id} parts={heading} className={cn(size === "lg" ? "display-lg" : "display-md", "max-w-[18ch]")} />
        {body && <p className="mt-6 max-w-lg text-[1.05rem] opacity-70">{body}</p>}
      </div>
    </header>
  );
}

import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/content";
import { cn } from "@/lib/cn";
import logo from "@/public/logo.png";

type Props = { className?: string; size?: number; onClick?: () => void; priority?: boolean };

export function Logo({ className, size = 30, onClick, priority = false }: Props) {
  return (
    <Link href="/" onClick={onClick} className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${business.name}, home`}>
      <Image
        src={logo}
        alt=""
        width={size}
        height={size}
        priority={priority}
        className="rounded-[22%] transition-transform duration-700 ease-house group-hover:rotate-[-8deg]"
      />
      <span className="whitespace-nowrap font-display text-[1.15rem] font-semibold tracking-[-0.03em]">{business.name}</span>
    </Link>
  );
}

/**
 * Abstract UI fragments that stand in for the actual work.
 * Purely decorative: every root is aria-hidden.
 */
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { cn } from "@/lib/cn";

const Bar = ({ className }: { className?: string }) => <i className={cn("block h-2 rounded-full bg-current", className)} />;

/** A small business site: nav, headline, image, CTA. */
export function SiteMock() {
  return (
    <BrowserFrame url="yourbusiness.com">
      <div className="aspect-[16/11] p-5 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <i className="block size-4 rounded-[4px] bg-acid" />
            <Bar className="w-14 opacity-50" />
          </span>
          <span className="hidden gap-4 sm:flex">
            <Bar className="w-8 opacity-25" />
            <Bar className="w-8 opacity-25" />
            <Bar className="w-8 opacity-25" />
          </span>
        </div>
        <div className="mt-[8%] grid grid-cols-12 gap-4">
          <div className="col-span-7 space-y-3">
            <i className="block h-[clamp(0.9rem,2.4vw,1.6rem)] w-[92%] rounded-sm bg-paper/85" />
            <i className="block h-[clamp(0.9rem,2.4vw,1.6rem)] w-[70%] rounded-sm bg-paper/85" />
            <i className="block h-[clamp(0.9rem,2.4vw,1.6rem)] w-[45%] rounded-sm bg-acid" />
            <div className="space-y-1.5 pt-3">
              <Bar className="h-1.5 w-[80%] opacity-20" />
              <Bar className="h-1.5 w-[65%] opacity-20" />
            </div>
            <span className="mt-4 inline-block rounded-full bg-paper px-4 py-1.5">
              <Bar className="h-1.5 w-10 bg-ink" />
            </span>
          </div>
          <div className="col-span-5 aspect-[4/5] overflow-hidden rounded-md bg-[repeating-linear-gradient(135deg,rgba(238,234,226,0.08)_0_2px,transparent_2px_10px)]" />
        </div>
      </div>
    </BrowserFrame>
  );
}

/** A search result plus a technical checklist. */
export function SeoMock() {
  const checks = ["Pages indexed", "Structured data valid", "Mobile friendly", "Titles under 60 chars", "Sitemap submitted"];
  return (
    <div aria-hidden="true" className="relative">
      <BrowserFrame url="google.com/search">
        <div className="space-y-6 p-5 sm:p-8">
          <div className="flex items-center gap-3 rounded-full border border-paper/15 px-4 py-2.5">
            <i className="block size-3 rounded-full border border-current opacity-40" />
            <span className="font-mono text-[0.78rem] opacity-80">web designer near me</span>
          </div>
          <div className="space-y-1.5 border-l-2 border-acid pl-4">
            <p className="font-mono text-[0.68rem] opacity-50">yourbusiness.com › services</p>
            <p className="text-[1.05rem] font-medium text-acid">Web Design for Local Businesses | Your Business</p>
            <p className="text-[0.82rem] opacity-60">Fast, custom websites with clear prices. See packages and what&apos;s included…</p>
          </div>
          {[0, 1].map((n) => (
            <div key={n} className="space-y-2 pl-4 opacity-30">
              <Bar className="h-1.5 w-28" />
              <Bar className="w-[70%]" />
              <Bar className="h-1.5 w-[85%]" />
            </div>
          ))}
        </div>
      </BrowserFrame>
      <div className="absolute -bottom-10 right-[-4%] w-[58%] rotate-[2.5deg] rounded-lg bg-paper p-4 text-ink shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] sm:p-5">
        <p className="meta mb-3 opacity-70">audit.txt</p>
        <ul className="space-y-1.5 font-mono text-[0.72rem]">
          {checks.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <span className="grid size-3.5 place-items-center rounded-[3px] bg-ink text-[0.55rem] text-acid">✓</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A map tile with a pin and the business panel that appears beside it. */
export function MapMock() {
  return (
    <div aria-hidden="true" className="grid overflow-hidden rounded-xl border border-ink/15 sm:grid-cols-[1.2fr_1fr]">
      <div className="relative aspect-[4/3] bg-[#e3dfd5] sm:aspect-auto">
        <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="#131110" strokeOpacity="0.12">
            <path d="M-10 80 C90 60 160 120 420 90" strokeWidth="14" />
            <path d="M120 -10 C140 100 100 200 150 320" strokeWidth="10" />
            <path d="M-10 230 C120 210 260 250 420 200" strokeWidth="8" />
            <path d="M280 -10 L300 320" strokeWidth="6" />
          </g>
          <g fill="#131110" fillOpacity="0.07">
            <rect x="170" y="120" width="70" height="50" rx="4" />
            <rect x="20" y="120" width="70" height="70" rx="4" />
            <rect x="320" y="120" width="60" height="60" rx="4" />
          </g>
        </svg>
        <div className="absolute left-[52%] top-[44%] -translate-x-1/2 -translate-y-full">
          <svg viewBox="0 0 30 40" className="h-11 w-8 drop-shadow-md">
            <path d="M15 39C15 39 2 23 2 14a13 13 0 0 1 26 0c0 9-13 25-13 25Z" fill="#131110" />
            <rect x="10" y="9" width="10" height="10" fill="#ff5b22" />
          </svg>
        </div>
      </div>
      <div className="space-y-4 bg-white/60 p-6">
        <p className="font-display text-xl font-semibold tracking-[-0.02em]">Your Business</p>
        <p className="text-sm opacity-60">Web designer · Open · Closes 6 pm</p>
        <div className="grid grid-cols-3 gap-2 text-center text-[0.7rem] font-medium">
          {["Directions", "Call", "WhatsApp"].map((a) => (
            <span key={a} className="rounded-full border border-ink/20 py-1.5">{a}</span>
          ))}
        </div>
        <div className="space-y-1.5 pt-2 opacity-30">
          <Bar className="h-1.5 w-full" />
          <Bar className="h-1.5 w-[80%]" />
          <Bar className="h-1.5 w-[60%]" />
        </div>
      </div>
    </div>
  );
}

/** A month of posts as a 3x3 grid of small compositions. */
export function PostGridMock() {
  const tiles = [
    "bg-acid",
    "bg-paper/90",
    "bg-[repeating-linear-gradient(90deg,rgba(238,234,226,0.14)_0_1px,transparent_1px_12px)]",
    "bg-paper/10",
    "bg-acid",
    "bg-paper/90",
    "bg-paper/90",
    "bg-[radial-gradient(circle_at_30%_70%,#ff5b22_0_22%,transparent_23%)] bg-paper/10",
    "bg-paper/10",
  ];
  return (
    <div aria-hidden="true" className="grid grid-cols-3 gap-2 sm:gap-3">
      {tiles.map((t, i) => (
        <div key={i} className={cn("relative aspect-square overflow-hidden rounded-md", t)}>
          {i % 3 === 1 && <i className="absolute bottom-[14%] left-[12%] block h-[9%] w-[55%] rounded-sm bg-ink" />}
          {i === 3 && <span className="accent-word absolute inset-0 grid place-items-center text-[clamp(1.2rem,3vw,2.4rem)]">Mon.</span>}
          {i === 8 && <span className="meta absolute bottom-2 left-2 opacity-70">30 / 30</span>}
        </div>
      ))}
    </div>
  );
}

/** A product card and the cart summary next to it. */
export function StoreMock() {
  return (
    <div aria-hidden="true" className="grid gap-4 sm:grid-cols-[1fr_0.9fr]">
      <div className="overflow-hidden rounded-xl border border-paper/15 bg-[#1a1915]">
        <div className="relative aspect-square bg-[repeating-linear-gradient(45deg,rgba(238,234,226,0.06)_0_2px,transparent_2px_14px)]">
          <i className="absolute left-1/2 top-1/2 block size-[42%] -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-[18%] bg-paper/80" />
          <span className="meta absolute left-3 top-3 rounded-full bg-acid px-2 py-0.5 text-ink">In stock</span>
        </div>
        <div className="flex items-end justify-between p-4">
          <div className="space-y-2">
            <Bar className="w-24 opacity-70" />
            <Bar className="h-1.5 w-14 opacity-30" />
          </div>
          <span className="font-mono text-sm">$48.00</span>
        </div>
      </div>
      <div className="flex flex-col rounded-xl bg-paper p-5 text-ink">
        <p className="meta mb-4 opacity-70">Cart · 2 items</p>
        {[48, 32].map((p, i) => (
          <div key={i} className="flex items-center gap-3 border-b border-ink/10 py-3">
            <i className="block size-9 rounded-md bg-ink/10" />
            <Bar className="w-16 opacity-50" />
            <span className="ml-auto font-mono text-xs">${p}.00</span>
          </div>
        ))}
        <div className="mt-auto space-y-1.5 pt-6 font-mono text-xs">
          <p className="flex justify-between opacity-60"><span>Shipping</span><span>$6.00</span></p>
          <p className="flex justify-between text-sm font-semibold"><span>Total</span><span>$86.00</span></p>
        </div>
        <span className="mt-4 rounded-full bg-ink py-2.5 text-center text-xs font-medium text-paper">Checkout</span>
      </div>
    </div>
  );
}

/** A tall single page drifting slowly inside a phone-width frame. */
export function LandingMock() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[30rem] w-[min(17rem,100%)] overflow-hidden rounded-[1.6rem] border border-paper/20 bg-[#1a1915] p-2">
      <div className="h-full overflow-hidden rounded-[1.15rem] bg-ink">
        <div className="space-y-8 p-5 motion-safe:animate-[scroll-page_14s_ease-in-out_infinite_alternate]">
          <div className="space-y-2 pt-6">
            <i className="block h-5 w-[90%] rounded-sm bg-paper/85" />
            <i className="block h-5 w-[60%] rounded-sm bg-acid" />
            <Bar className="mt-3 h-1.5 w-[80%] opacity-25" />
            <span className="mt-4 inline-block rounded-full bg-acid px-5 py-2"><Bar className="h-1.5 w-12 bg-ink" /></span>
          </div>
          <div className="aspect-video rounded-md bg-[repeating-linear-gradient(135deg,rgba(238,234,226,0.08)_0_2px,transparent_2px_10px)]" />
          {["Problem", "Offer", "Proof", "Price"].map((s) => (
            <div key={s} className="space-y-2 border-t border-paper/10 pt-4">
              <span className="meta opacity-70">{s}</span>
              <Bar className="w-[85%] opacity-40" />
              <Bar className="h-1.5 w-[70%] opacity-20" />
              <Bar className="h-1.5 w-[75%] opacity-20" />
            </div>
          ))}
          <div className="space-y-2 rounded-lg border border-paper/15 p-4">
            <Bar className="h-6 w-full opacity-10" />
            <Bar className="h-6 w-full opacity-10" />
            <span className="block rounded-full bg-acid py-2"><Bar className="mx-auto h-1.5 w-14 bg-ink" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Admin dashboard: sidebar, figures as bars, a table of rows. */
export function DashboardMock() {
  const bars = [34, 52, 41, 68, 57, 80, 63, 90, 72];
  return (
    <BrowserFrame url="admin.yourbusiness.com">
      <div className="grid grid-cols-[3.25rem_1fr] sm:grid-cols-[8rem_1fr]">
        <div className="space-y-3 border-r border-paper/10 p-3 sm:p-4">
          <i className="mb-5 block size-5 rounded-[4px] bg-acid" />
          {[0.9, 0.25, 0.25, 0.25, 0.25].map((o, i) => (
            <i key={i} style={{ opacity: o }} className="block h-1.5 w-full rounded-full bg-current" />
          ))}
        </div>
        <div className="space-y-5 p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-3">
            {["Orders", "Leads", "Bookings"].map((l) => (
              <div key={l} className="rounded-md border border-paper/10 p-3">
                <p className="meta text-[0.6rem] opacity-70">{l}</p>
                <Bar className="mt-2 h-3 w-10 opacity-80" />
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1.5 rounded-md border border-paper/10 p-3 sm:h-28">
            {bars.map((b, i) => (
              <i key={i} style={{ height: `${b}%` }} className={cn("block flex-1 rounded-[2px]", i === bars.length - 2 ? "bg-acid" : "bg-paper/25")} />
            ))}
          </div>
          <div className="space-y-0 text-[0.7rem]">
            {[0, 1, 2].map((r) => (
              <div key={r} className="flex items-center gap-3 border-t border-paper/10 py-2.5">
                <i className="block size-2 rounded-full bg-paper/40" />
                <Bar className="h-1.5 w-20 opacity-40" />
                <Bar className="ml-auto h-1.5 w-10 opacity-25" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/** A short chatbot exchange that hands off to WhatsApp. */
export function ChatMock() {
  return (
    <div aria-hidden="true" className="space-y-3 rounded-xl border border-paper/15 bg-[#1a1915] p-4 text-[0.85rem] sm:p-5">
      <p className="meta mb-2 flex items-center gap-2 opacity-70">
        <i className="block size-2 rounded-full bg-acid" /> Site assistant
      </p>
      <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-paper px-3.5 py-2 text-ink">Do you deliver to Lahore, and how long does it take?</p>
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-paper/10 px-3.5 py-2">
        Yes. Orders inside Lahore usually arrive in 2–3 working days. Delivery is free over the amount on our shipping page.
      </p>
      <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-paper px-3.5 py-2 text-ink">Can I change the size after ordering?</p>
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-paper/10 px-3.5 py-2">
        That one needs a person. I&apos;ll pass you to the team on WhatsApp with your order details.
      </p>
      <span className="inline-flex items-center gap-2 rounded-full bg-acid px-3.5 py-1.5 text-[0.75rem] font-medium text-ink">Continue on WhatsApp →</span>
    </div>
  );
}

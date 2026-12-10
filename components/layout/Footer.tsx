import Link from "next/link";
import { business, footer, nav, services, whatsappMessages } from "@/data/content";
import { waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="defer-paint relative overflow-hidden border-t border-paper/10">
      <div className="wrap grid gap-14 pb-10 pt-20 lg:grid-cols-12 lg:gap-8 md:pt-28">
        <div className="lg:col-span-5">
          <Logo size={34} />
          <p className="mt-6 max-w-sm text-[1.05rem] opacity-70">{footer.line}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h2 className="meta mb-5 opacity-70">Pages</h2>
            <ul className="space-y-2.5">
              <li><Link href="/" className="opacity-80 transition-opacity hover:opacity-100">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="opacity-80 transition-opacity hover:opacity-100">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="meta mb-5 opacity-70">Services</h2>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="opacity-80 transition-opacity hover:opacity-100">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="meta mb-5 opacity-70">Contact</h2>
            <ul className="space-y-2.5">
              <li><a href={`mailto:${business.email}`} className="opacity-80 transition-opacity hover:opacity-100">{business.email}</a></li>
              <li>
                <a href={waLink(whatsappMessages.default)} target="_blank" rel="noopener noreferrer" className="opacity-80 transition-opacity hover:opacity-100">
                  WhatsApp {business.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <svg viewBox="0 0 1080 190" className="block h-auto w-full select-none">
          <text x="-6" y="172" fill="rgba(238,234,226,0.06)" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 228, letterSpacing: "-0.05em" }}>
            Core Web<tspan fill="rgba(212,245,66,0.6)">.</tspan>
          </text>
        </svg>
      </div>

      <div className="wrap flex flex-col justify-between gap-2 border-t border-paper/10 py-6 sm:flex-row">
        <p className="meta opacity-70">© {footer.year} {business.legalName}. All rights reserved.</p>
        <p className="meta opacity-70">Designed and built in-house</p>
      </div>
    </footer>
  );
}

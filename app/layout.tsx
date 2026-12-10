import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Hanken_Grotesk, Geist_Mono, Instrument_Serif } from "next/font/google";
import { business, seo, services } from "@/data/content";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Loader, visitedScript } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import "./globals.css";

const display = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: seo.home.title, template: `%s | ${business.name}` },
  description: seo.home.description,
  applicationName: business.name,
  openGraph: { siteName: business.name, type: "website", locale: "en_US" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#131110",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: business.name,
  url: business.url,
  logo: `${business.url}/logo.png`,
  email: business.email,
  description: business.description,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: business.email,
      telephone: `+${business.whatsapp}`,
      availableLanguage: ["English"],
    },
  ],
  knowsAbout: services.map((s) => s.title),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${text.variable} ${mono.variable} ${serif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: visitedScript }} />
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}.split-word{transform:none!important}[data-reveal=draw] path{stroke-dashoffset:0!important}.cw-loader{display:none}'}</style>
        </noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[66]" />
        <Loader />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppWidget />
          <Cursor />
        </SmoothScroll>
        <RevealObserver />
      </body>
    </html>
  );
}

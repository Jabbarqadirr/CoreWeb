# Core Web

Marketing site for Core Web, a web design and development studio. Five pages: Home, Services, Pricing, About, Contact.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, GSAP ScrollTrigger and Lenis.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

Node 20.9 or newer is required.

## Editing content and prices

All copy, prices, links and contact details live in **`data/content.ts`**. You shouldn't need to touch a component to change words or numbers.

| To change | Edit in `data/content.ts` |
| --- | --- |
| Email, WhatsApp number | `business` |
| Prefilled WhatsApp messages | `whatsappMessages` |
| Hero headline | `heroHeadlines` (three options) and `activeHeadline` (which one is shown) |
| Services (titles, what's included, timelines) | `services` |
| Package prices and features | `packages` |
| Comparison table rows | `pricingPage.comparison` |
| FAQ | `faq.items` |
| About story, principles, tools | `about` |
| Team | `about.team.members`. Add `name` and `photo` (a path in `/public`) when ready |
| Page titles and descriptions (SEO) | `seo` |

### Testimonials and numbers

The Home page has a proof section that reads `proof.testimonials` and `proof.stats`. Both are empty on purpose: nothing is invented. While they're empty, the section is hidden in production and shows a dashed TODO box in development. Add real quotes or verifiable numbers and it appears automatically. Numbers count up when scrolled into view.

### Logo

`public/logo.png` is a placeholder mark (a "C" bracket around a lime core). Replace it with the real logo at the same path; the navbar, footer, loader and structured data pick it up. Also replace `app/icon.png` (favicon, 256×256) and `app/apple-icon.png` (180×180).

If the real logo has its own colours, update the three tokens at the top of `app/globals.css` (`--color-ink`, `--color-paper`, `--color-acid`).

## Environment variables

See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live URL, e.g. `https://coreweb.com`. Used for canonical links, Open Graph, sitemap and robots. |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com). Sends contact-form emails. |
| `CONTACT_FROM_EMAIL` | Sender address. Must be on a domain verified in Resend, e.g. `Core Web Website <hello@coreweb.com>`. |
| `CONTACT_TO_EMAIL` | Where enquiries go. Defaults to `Coreweb@gmail.com`. Comma-separate for several. |

Without `RESEND_API_KEY`, the form logs submissions to the terminal in development and returns an error in production (the visitor is pointed to WhatsApp).

Until you verify a domain in Resend, you can use their test sender `onboarding@resend.dev`, but it only delivers to the email address of your own Resend account.

### Contact form protection

- Honeypot field: bots that fill the hidden `website` field get a fake success and nothing is sent.
- Rate limit: 5 submissions per IP per 10 minutes, kept in memory. On Vercel each server instance keeps its own count, which is enough for a small site. For stricter limits, swap it for Upstash Redis.
- The same validation runs in the browser and on the server (`lib/contact.ts`).

## Deploying to Vercel

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, **Add New → Project** and import the repository. The framework is detected as Next.js; keep the defaults.
3. Under **Environment Variables**, add the four variables above.
4. Deploy. Then add your domain under **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` to match (redeploy after changing it).
5. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

## How it's put together

```
app/                    routes, metadata, sitemap, robots, OG image, contact API
components/layout/      navbar, footer, loader, cursor, smooth scroll, WhatsApp widget
components/sections/    page sections, grouped by page
components/ui/          small reusable pieces (buttons, split text, reveals, accordion)
data/content.ts         every word, price and link
lib/                    helpers (WhatsApp links, validation, device checks)
```

### Motion and performance

- Scroll reveals, split-text headlines, hand-drawn strokes and mockup reveals are plain CSS, switched on by one small inline observer script (`components/layout/RevealObserver.tsx`). They work before React hydrates and cost almost nothing on phones.
- Lenis smooth scroll loads only on desktop with a mouse or trackpad. GSAP and ScrollTrigger load only on Home at 1024px and wider, for the pinned Process sequence. Framer Motion loads only where it's used: the contact form and the parallax mockups.
- The hero dot-field canvas runs only on capable desktops and pauses offscreen; everyone else gets a static dot pattern.
- `prefers-reduced-motion` turns off movement everywhere. The custom cursor, magnetic buttons, parallax and canvas are also off on touch and low-power devices.
- Offscreen sections use `content-visibility: auto`, so the browser skips laying them out until they're close to the viewport.

Lighthouse measured locally on the production build: Accessibility, Best Practices and SEO 100 on every page. Performance is 99–100 on desktop for most pages and roughly 75–93 on mobile. On mobile, LCP is under 1.2s and CLS is 0, so the remaining cost is main-thread time during hydration. Local mobile runs vary by about ±10 between runs, so check again on the deployed site with PageSpeed Insights.

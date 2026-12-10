/**
 * Every word, price and link on the site lives here.
 * Edit this file to change copy, prices or contact details. No component needs touching.
 */

export type HeadlinePart = { text: string; accent?: boolean };

export type Service = {
  slug: string;
  title: string;
  /** One line used in the Home index. */
  summary: string;
  /** Short detail revealed on hover in the Home index. */
  detail: string;
  whatItIs: string;
  whoFor: string;
  included: string[];
  timeline: string;
};

export type PackageId = "starter" | "growth" | "scale";

export type Package = {
  id: PackageId;
  name: string;
  price: number;
  tagline: string;
  features: string[];
  recommended?: boolean;
};

export type Testimonial = { quote: string; name: string; role: string };
export type Stat = { value: number; suffix?: string; label: string };
export type TeamMember = { role: string; name?: string; bio: string; photo?: string };

/* ------------------------------------------------------------------ */
/* Business                                                            */
/* ------------------------------------------------------------------ */

export const business = {
  name: "Core Web",
  legalName: "Core Web",
  category: "Website design and development studio",
  description:
    "Core Web designs and builds websites, online stores, dashboards and AI chatbots on WordPress and Next.js.",
  email: "Coreweb@gmail.com",
  whatsapp: "923133143683",
  whatsappDisplay: "+92 313 314 3683",
  /** Set NEXT_PUBLIC_SITE_URL in your environment for production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://coreweb.vercel.app",
  currency: "USD",
};

export const whatsappMessages = {
  default: "Hi Core Web, I'd like to talk about a website.",
  quote: "Hi Core Web, I'd like a quote for a website. Here's what I need:",
  pricing: "Hi Core Web, I have a question about your pricing packages.",
  consultation: "Hi Core Web, I'd like to book a short consultation call. When are you free?",
  package: (name: string, price: string) =>
    `Hi Core Web, I'm interested in the ${name} package (${price}). Can we talk about my project?`,
};

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

/** Three directions. The site uses `heroHeadlines[activeHeadline]`. */
export const heroHeadlines: HeadlinePart[][] = [
  [{ text: "Websites that" }, { text: "earn", accent: true }, { text: "their keep." }],
  [{ text: "Built to be found." }, { text: "Built to" }, { text: "sell.", accent: true }],
  [{ text: "Your next website should" }, { text: "pay", accent: true }, { text: "for itself." }],
];
export const activeHeadline = 0;

export const hero = {
  eyebrow: "Web design & development studio",
  subline:
    "We design and build fast, well-made sites on WordPress and Next.js, plus the stores, dashboards and chatbots behind them. Fixed prices. You talk to the people doing the work.",
  primaryCta: { label: "Get a Quote", href: "/contact" },
  secondaryCta: { label: "See Pricing", href: "/pricing" },
  note: "Replies within one working day",
};

export const servicesIntro = {
  label: "Services",
  heading: "Six things we do, and do properly.",
  body: "Most clients start with one and add the rest later. Hover a line to see what's in it.",
};

export const techStrip = [
  "WordPress",
  "React",
  "Next.js",
  "WooCommerce",
  "AI Chatbots",
  "Custom Dashboards",
];

/** Home: what ships with every build, whichever package. */
export const standards = {
  label: "Standard",
  heading: [{ text: "Built into" }, { text: "every", accent: true }, { text: "site we ship." }] as HeadlinePart[],
  body: "Not add-ons, not upsells. These come with the Starter package and everything above it.",
  items: [
    {
      id: "speed",
      title: "Fast on a phone, not just a laptop",
      body: "We test on a mid-range Android over mobile data before launch. Images are compressed, scripts are trimmed, fonts load without jumping.",
    },
    {
      id: "edit",
      title: "You can edit it yourself",
      body: "Change text, prices and photos from a simple dashboard. We record a walkthrough so you don't have to remember.",
    },
    {
      id: "search",
      title: "Set up to be found",
      body: "Titles, descriptions, sitemap and Search Console are done on day one, not left for later.",
    },
    {
      id: "whatsapp",
      title: "One tap to WhatsApp",
      body: "Visitors can message you from any page with the details already filled in.",
    },
    {
      id: "own",
      title: "Yours, outright",
      body: "Domain, hosting and code in your name. If you ever move on, you take everything with you.",
    },
  ],
};

export const workProcess = {
  label: "Process",
  heading: "Four steps. No mystery in between.",
  steps: [
    {
      title: "Discover",
      when: "Days 1–3",
      body: "A 30-minute call and a short questionnaire. We agree what the site has to do, who it's for and what finished looks like. You get a written scope and a fixed price.",
    },
    {
      title: "Design",
      when: "Week 1–2",
      body: "We design the key pages for desktop and mobile in Figma. You comment directly on the designs. Changes happen here, where they cost minutes, not days.",
    },
    {
      title: "Build",
      when: "Week 2–3",
      body: "We build on a private staging link you can open any time. Content goes in, forms get wired up, every page gets checked for speed on a real phone.",
    },
    {
      title: "Launch",
      when: "Launch week",
      body: "Domain, hosting, analytics and Search Console connected. We go live, watch for problems, and walk you through editing the site yourself.",
    },
  ],
};

export const pricingTeaser = {
  label: "Pricing",
  heading: "Prices on the page, not behind a call.",
  link: { label: "Compare everything", href: "/pricing" },
};

export const proof = {
  label: "Proof",
  heading: "What clients say once the site is live.",
  /** Add real testimonials here. The section stays hidden in production while this is empty. */
  testimonials: [] as Testimonial[],
  /** Add real, verifiable numbers here. Hidden in production while empty. */
  stats: [] as Stat[],
};

export const closingCta = {
  label: "Start",
  heading: [{ text: "Got a project?" }, { text: "Let's" }, { text: "talk.", accent: true }] as HeadlinePart[],
  body: "Send a few lines about what you need. We'll reply with questions, a rough timeline and a price.",
  button: { label: "Get a Quote", href: "/contact" },
  whatsappLabel: "Or message us on WhatsApp",
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services: Service[] = [
  {
    slug: "website-design",
    title: "Website Designing",
    summary: "Custom sites on WordPress or Next.js.",
    detail:
      "Designed in Figma, built by hand, handed over with a short video showing you how to edit it.",
    whatItIs:
      "A website designed around your business, not a theme with your logo dropped in. We build on WordPress when you want to edit everything yourself, or Next.js when speed and custom features matter more.",
    whoFor: "Businesses whose current site is slow, dated or impossible to update.",
    included: [
      "Custom design for desktop and mobile",
      "Build on WordPress or Next.js, with the choice explained",
      "Speed and accessibility checks before launch",
      "A recorded walkthrough for editing your content",
    ],
    timeline: "2–4 weeks",
  },
  {
    slug: "seo",
    title: "SEO",
    summary: "Show up when people search for what you sell.",
    detail: "Technical fixes first, then page structure and content that matches real searches.",
    whatItIs:
      "Technical fixes, page structure and content guidance so search engines understand what you do and where you do it. No keyword stuffing, no link schemes.",
    whoFor: "Sites that exist but don't appear when customers search.",
    included: [
      "Technical audit and fixes: speed, indexing, structured data",
      "A keyword map for your main pages",
      "Rewritten titles, headings and meta descriptions",
      "Search Console setup and a monthly check-in",
    ],
    timeline: "Setup in 1–2 weeks. Rankings build over 3–6 months.",
  },
  {
    slug: "gmb-setup",
    title: "GMB Setup",
    summary: "A Google Business Profile that's actually complete.",
    detail: "Right categories, hours, photos and links, so you show up on Maps for nearby searches.",
    whatItIs:
      "We set up or clean up your Google Business Profile so it appears on Maps and local results with the right hours, categories, photos and a way to contact you.",
    whoFor: "Local businesses: clinics, restaurants, shops, salons, trades.",
    included: [
      "Profile creation, or help with verification",
      "Categories, services and service area set correctly",
      "Photos, description, and booking or WhatsApp links",
      "A simple routine for getting and answering reviews",
    ],
    timeline: "3–7 days, plus Google's verification time.",
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    summary: "Regular posting, planned a month ahead.",
    detail: "Post designs that match your site, captions written for you, a calendar you approve once.",
    whatItIs:
      "Consistent posting on Instagram, Facebook and LinkedIn. We plan a month at a time, design every post in your brand style and schedule it. You approve the calendar once.",
    whoFor: "Owners who know they should post, and never find the time.",
    included: [
      "A monthly content calendar for approval",
      "Post and story designs in your brand style",
      "Captions, hashtags and scheduling",
      "A short monthly note on what worked",
    ],
    timeline: "First month planned within a week. Then ongoing, month to month.",
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Store",
    summary: "Stores with payments, shipping and stock that work.",
    detail: "WooCommerce or a custom Next.js storefront. Checkout tested on real phones before launch.",
    whatItIs:
      "An online store on WooCommerce or a custom Next.js storefront, with payments, shipping rules and stock levels set up and tested before your first customer arrives.",
    whoFor: "Sellers moving off marketplaces or taking orders through Instagram DMs.",
    included: [
      "Product catalogue setup and import",
      "Payment gateway and shipping rules",
      "Order emails, invoices and low-stock alerts",
      "Checkout tested end to end on real phones",
    ],
    timeline: "3–6 weeks",
  },
  {
    slug: "landing-page",
    title: "Landing Page",
    summary: "One page, one offer, one action.",
    detail: "Built for ad traffic and launches. Loads fast, tracks conversions, easy to test.",
    whatItIs:
      "A single focused page for one offer. Built to load fast and turn ad, campaign or launch traffic into leads or sales.",
    whoFor: "Ad campaigns, product launches and lead generation.",
    included: [
      "Copy structure and wireframe before design",
      "Design and build with a form or WhatsApp capture",
      "Analytics and conversion tracking",
      "Sections built so you can test variations later",
    ],
    timeline: "5–10 days",
  },
];

export const servicesPage = {
  label: "Services",
  heading: [{ text: "What we" }, { text: "make,", accent: true }, { text: "and who it's for." }] as HeadlinePart[],
  intro:
    "Each service below can stand on its own. Most clients start with a website and add SEO, a Google profile or a store once the foundation is in place.",
};

export const extras = {
  label: "Beyond the site",
  heading: "Dashboards and chatbots, built into what you already have.",
  items: [
    {
      title: "Custom Dashboards",
      body: "Admin panels and client portals built in Next.js. Orders, bookings, leads, inventory: whatever your team checks every morning, in one screen instead of five spreadsheets.",
      points: ["Login and roles for your team", "Connected to your site, store or database", "Exports to CSV and PDF"],
    },
    {
      title: "AI Chatbot Integration",
      body: "A chatbot that knows your own pages, prices and FAQs. It answers the routine questions at 2am, and hands the conversation to WhatsApp when a person is needed.",
      points: ["Trained on your content, not the whole internet", "Hand-off to WhatsApp or email", "Conversation log you can review"],
    },
  ],
};

export const faq = {
  label: "FAQ",
  heading: "Questions people ask before they hire us.",
  items: [
    {
      q: "How long does a website take?",
      a: "A Starter site usually takes 1–2 weeks, Growth 2–4 weeks, and Scale 4–8 weeks depending on the store or dashboard. The biggest variable is content: if your text and photos are ready, we move faster. You'll get a dated timeline with the scope.",
    },
    {
      q: "How many revisions do I get?",
      a: "Each package has a set number of revision rounds: 1 for Starter, 3 for Growth and Scale. A round means you send one consolidated list of changes and we make them. Small fixes after launch, like typos or a swapped photo, aren't counted.",
    },
    {
      q: "Do you handle hosting and domains?",
      a: "Yes. We'll recommend hosting that suits the build (managed WordPress hosting or Vercel for Next.js), set it up in your name and connect your domain. Hosting and domain fees are paid directly to the provider, so you're never locked to us.",
    },
    {
      q: "Who owns the website and files?",
      a: "You do, once the final payment is made. That includes the design files, the code, the content and all logins. If you ever move to another developer, we'll hand everything over.",
    },
    {
      q: "How do payments work?",
      a: "50% to start, 50% before launch. For larger Scale projects we can split it into three milestones. We accept bank transfer and the usual international options; ask and we'll tell you what works from your country.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    price: 299,
    tagline: "A clean, fast site to get you online properly.",
    features: [
      "Up to 3 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form",
      "1 revision round",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: 699,
    tagline: "For businesses that need the site to bring in work.",
    recommended: true,
    features: [
      "Up to 7 pages",
      "Custom design and animations",
      "On-page SEO",
      "Google Business Profile setup",
      "WhatsApp integration",
      "3 revision rounds",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    price: 1499,
    tagline: "A store or a dashboard, with the extras switched on.",
    features: [
      "Ecommerce store or custom dashboard",
      "Up to 15 pages",
      "Advanced SEO",
      "Social media setup",
      "AI chatbot integration",
      "Priority support",
      "30 days post-launch support",
    ],
  },
];

export const pricingPage = {
  label: "Pricing",
  heading: [{ text: "Three packages." }, { text: "Fixed", accent: true }, { text: "prices." }] as HeadlinePart[],
  intro:
    "Pick the closest fit. If your project sits between two, we'll quote the difference rather than push you up a tier.",
  recommendedLabel: "Most picked",
  buttonLabel: "Start on WhatsApp",
  comparisonHeading: "Side by side",
  /** true = included, false = not included, string = shown as-is */
  comparison: [
    { feature: "Pages", values: ["Up to 3", "Up to 7", "Up to 15"] },
    { feature: "Responsive design", values: [true, true, true] },
    { feature: "Custom design and animations", values: [false, true, true] },
    { feature: "SEO", values: ["Basic setup", "On-page", "Advanced"] },
    { feature: "Contact form", values: [true, true, true] },
    { feature: "Google Business Profile setup", values: [false, true, true] },
    { feature: "WhatsApp integration", values: [false, true, true] },
    { feature: "Ecommerce store or custom dashboard", values: [false, false, true] },
    { feature: "Social media setup", values: [false, false, true] },
    { feature: "AI chatbot integration", values: [false, false, true] },
    { feature: "Revision rounds", values: ["1", "3", "3"] },
    { feature: "Priority support", values: [false, false, true] },
    { feature: "Post-launch support", values: [false, false, "30 days"] },
  ] as { feature: string; values: (boolean | string)[] }[],
  customLine: "Need something different? Tell us what you need and we will quote it.",
  customCta: { label: "Ask for a custom quote", href: "/contact" },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  label: "About",
  heading: [{ text: "A small studio that" }, { text: "answers", accent: true }, { text: "its messages." }] as HeadlinePart[],
  intro:
    "We design and build websites for businesses that want a clear price, a fast site, and someone who picks up when something breaks.",
  story: [
    "Core Web started from a pattern we kept running into. Businesses paying for websites that looked fine in a screenshot and did nothing else. Slow on phones. Contact forms that went nowhere. A developer who stopped replying after launch.",
    "So we built the studio the other way round. A small team. Prices written down before work starts. The person who designs your site is the person you message on WhatsApp, and they still answer six months later.",
    "We work on WordPress when you want to run the site yourself, and on Next.js when you need something faster or more custom. Either way, you get a site you own outright and know how to edit.",
  ],
  howWeWork: {
    label: "How we work",
    items: [
      { title: "One point of contact", body: "You talk to the person building your site. No account managers relaying messages." },
      { title: "Scope and price in writing", body: "Before any work starts, you get a short document listing what's included, what isn't, and when." },
      { title: "Progress you can see", body: "A staging link from week one and a short update on WhatsApp every few days." },
      { title: "A proper handover", body: "Logins, files and a recorded walkthrough. Nothing held back." },
    ],
  },
  principles: {
    label: "Principles",
    heading: "Three rules we don't bend.",
    items: [
      { title: "Fast beats fancy.", body: "If an animation slows the page down on a mid-range phone, it goes. Your customers are on mobile data, not studio Wi-Fi." },
      { title: "Say the price first.", body: "You should know what something costs before you agree to it. That includes hosting, plugins and anything we'd recommend later." },
      { title: "Build it so you can run it.", body: "A site you can't update without us is a liability. We build things you can edit, and show you how." },
    ],
  },
  tools: {
    label: "Tools",
    heading: "What we build with.",
    groups: [
      { name: "Design", items: ["Figma", "Adobe Photoshop", "Illustrator"] },
      { name: "Build", items: ["WordPress", "WooCommerce", "Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { name: "Run", items: ["Vercel", "Managed WordPress hosting", "Google Search Console", "Google Analytics"] },
      { name: "AI", items: ["OpenAI API", "Anthropic API", "Vector search for site content"] },
    ],
  },
  team: {
    label: "Team",
    heading: "Who you'll work with.",
    /** Add `name` and `photo` (path in /public) when ready. Cards fall back to the role alone. */
    members: [
      { role: "Founder", bio: "Scopes every project, writes the quote and stays your main contact from first call to launch." },
      { role: "Lead Developer", bio: "Builds the WordPress and Next.js sites, dashboards and chatbot integrations, and keeps them fast." },
    ] as TeamMember[],
  },
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  label: "Contact",
  heading: [{ text: "Tell us what" }, { text: "you need.", accent: true }] as HeadlinePart[],
  intro:
    "A few lines is enough. We reply within one working day with questions, a rough timeline and a price. Prefer to talk? WhatsApp is fastest.",
  packageOptions: ["Starter", "Growth", "Scale", "Not sure"],
  success: "Thanks. Your message is in. We'll reply within one working day.",
  error: "Something went wrong sending that. Try again, or message us on WhatsApp.",
  rateLimited: "You've sent a few messages in a row. Give it a minute, or message us on WhatsApp.",
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  line: "Websites, stores, dashboards and chatbots. Designed and built by a small studio.",
  /** Update yearly, or leave as is. */
  year: 2026,
};

/* ------------------------------------------------------------------ */
/* Per-page SEO                                                        */
/* ------------------------------------------------------------------ */

export const seo = {
  home: {
    title: "Core Web | Web Design & Development Studio",
    description:
      "Core Web designs and builds fast websites on WordPress and Next.js, plus online stores, custom dashboards and AI chatbots. Fixed prices from $299.",
  },
  services: {
    title: "Services | Core Web",
    description:
      "Website design, SEO, Google Business Profile setup, social media management, ecommerce stores and landing pages. What's included and how long each takes.",
  },
  pricing: {
    title: "Pricing | Core Web",
    description:
      "Three fixed-price website packages: Starter $299, Growth $699 and Scale $1,499. Compare what's included and start a conversation on WhatsApp.",
  },
  about: {
    title: "About | Core Web",
    description:
      "Core Web is a small web design and development studio. How we work, the rules we follow and the tools we build with.",
  },
  contact: {
    title: "Contact | Core Web",
    description:
      "Tell us about your project. Send a message, email Coreweb@gmail.com or chat on WhatsApp at +92 313 314 3683.",
  },
};

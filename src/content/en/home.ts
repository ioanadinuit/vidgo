import type { HomeContent } from "@/content/types";

export const home: HomeContent = {
  keywords: ["platform", "erp", "seo", "migration"],
  badge: "Ready for performance from launch day",
  headline: "The technology of **Fortune 500** companies, for your online store.",
  subline: "Maintained in the interest of large corporations, so it delivers superior performance and security.",
  bookDemo: "Request a free demo",
  seePlatform: { text: "See everything it includes", href: "/en/platform" },
  heroAlt: "The Vendy Stack admin panel on a laptop: the order list, with the Vendy Stack logo",
  metrics: [
    { value: "0", label: "security incidents" },
    { value: "99.99%", label: "availability" },
    { value: "< 1.5 s", label: "load time on mobile" },
    { value: "0", label: "plugins to maintain" },
  ],
  services: {
    title: "Main services",
    subtitle: "A complete package, so you can focus on your business.",
    items: ["E‑commerce platform", "Website design", "Marketing", "Full integrations with ERPs, CRMs or other tools"],
  },
  pillars: {
    eyebrow: "Performance",
    title: "Your business grows. The application serves **without interruptions**.",
    chart: { value: "99.99%", label: "availability", caption: "A good sign of performance: the store stays available as you grow." },
    items: [
      {
        title: "Bots and traffic handled, served in under 1.5 s",
        body: "Customers are served in optimal time.",
      },
      {
        title: "The technology of Fortune 500 companies works for you",
        body: "Just as it works for large corporations, which have every interest in keeping it up to date with the latest technical requirements.",
      },
      {
        title: "The security of financial companies",
        body: "Built in naturally, from the start. Without the security incidents of PHP solutions and plugins.",
      },
      {
        title: "Dedicated servers, adaptable to your needs",
        body: "Scalable when you need more power for your campaigns.",
      },
    ],
    verify: "Check it yourself on PageSpeed",
  },
  marketing: {
    eyebrow: "Marketing",
    title: "Marketing integrations that **actually work**.",
    items: [
      {
        title: "Google Pixel, Meta Pixel and Google Merchant Center",
        body: "Integrated automatically.",
      },
      {
        title: "Native tracking of the most searched and most viewed products",
        body: "Live, right in the admin panel.",
      },
      {
        title: "Modern, with AI where it matters",
        body: "",
        chips: ["Automatic SEO completion", "SEO element evaluation", "Web editing without technical skills", "Chatbot integration", "GEO and AEO integrations"],
      },
      {
        title: "Automatic emails, straight from the platform",
        body: "Abandoned cart recovery, feedback requests and win-back emails.",
      },
    ],
    live: {
      title: "Tracked products",
      badge: "Live",
      searchedLabel: "Most searched",
      viewedLabel: "Most viewed",
      searched: [
        { name: "Running shoes", count: 184 },
        { name: "Urban backpack 25 L", count: 142 },
        { name: "Wireless headphones", count: 97 },
        { name: "Smartwatch", count: 61 },
      ],
      viewed: [
        { name: "Wireless headphones", count: 412 },
        { name: "Running shoes", count: 356 },
        { name: "LED desk lamp", count: 228 },
        { name: "Urban backpack 25 L", count: 173 },
      ],
    },
  },
  flow: {
    eyebrow: "Deterministic automation",
    title: "From order to shipping, **one single flow**.",
    description: "Each step triggers the next one automatically, either directly in the platform or through the ERP integrations, with no manual intervention. The application knows how to do everything on its own, with data privacy respected.",
    center: "No manual work",
    forwardLabel: "The order",
    returnLabel: "Returns, included",
    forward: ["Order placed", "Stock reserved", "Payment confirmed", "Invoice issued", "Shipping label issued", "Pickup via Innoship"],
    back: ["Electronic return", "Stock reallocated", "Return invoice", "Automatic refund*"],
    note: "* Automatic refunds work for payments made through Stripe.",
  },
  simple: {
    eyebrow: "No complexity",
    title: "Full integration with payments, couriers,\ninvoices, marketplaces, suppliers and **ERP**.",
    description: "No plugins. Everything comes included, from day one.",
    tangle: "Complicated upgrades and integrations",
    clean: "No plugins, everything included",
    nodes: ["Payments", "Couriers", "Invoices", "Marketplaces", "Suppliers", "ERP"],
  },
  pricing: {
    title: "Predictable pricing, no transaction fees.",
    body: "You know the cost upfront.",
  },
  stack: {
    techTitle: "The technology inside the platform",
    tech: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "jOOQ", "Liquibase", "HashiCorp Vault", "Nuxt", "Vue", "Docker", "Cloudflare"],
    integrationsTitle: "Integrations built into the platform, not bought as plugins",
    integrations: ["Google Merchant", "eMAG", "Stripe", "Netopia", "e-Factura (XML UBL)", "Innoship", "Sign in with Google", "Meta Pixel", "Disivo", "Hetzner", "Scaleway"],
  },
  migration: {
    eyebrow: "Migration",
    title: "Easy migration, **no headaches**.",
    items: [
      {
        title: "We take care of everything",
        body: "Product migration, existing features already tested, supplier integrations, testing before launch. We put your old site back for FREE, within a month, if you do not like it.",
      },
      {
        title: "Visible to you from day one",
        body: "You follow the store live while it is being built.",
      },
      {
        title: "0 SEO losses",
        body: "With us, SEO and your presence in Google are optimised during migration, for growth. The old links are kept.",
      },
    ],
    figureAlt: "A person relaxes on a lounge chair, drink in hand, while the migration happens",
  },
  founder: {
    eyebrow: "Who builds Vendy Stack",
    name: "Ioana Dinu",
    role: "Founder, Vendy Stack",
    lead: "You get technical consultancy from a complete team, led by an IT expert.",
    body: [
      "I have been programming since I was 14 and have 15 years of experience in software development. I studied Computer Science at Babeș-Bolyai University, with a bachelor's thesis on AI technologies, and hold a master's in distributed systems.",
      "At Jumbo, in the Netherlands, I worked in online retail and specialised in large-scale e-commerce.",
      "I started Vendy Stack in 2023 as the platform larger merchants could not find: no plugins, maintained by the person who wrote it.",
    ],
    facts: ["15 years of experience", "Bachelor's thesis on AI", "Online retail at Jumbo, Netherlands", "Babeș-Bolyai, Cluj"],
    photoAlt: "Ioana Dinu, founder of Vendy Stack",
    article: {
      text: "Read the interview on start-up.ro (Romanian)",
      href: "https://start-up.ro/de-la-stocurile-jumbo-la-propriul-startup-cum-a-construit-ioana-dinu-platforma-de-e-commerce-vidgo/",
    },
    more: { text: "More about me", href: "/en/about" },
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Stores running on **Vendy Stack**.",
    description: "Open them and use them like an ordinary shopper.",
    items: [
      {
        kind: "Live store",
        name: "biotu.ro",
        body: "A store for organic and natural products, migrated from PrestaShop with products, orders and customers, without stopping sales.",
        facts: ["over 7,000 products", "new domain since May 2026", "SEO 100/100"],
      },
      {
        kind: "Test environment",
        name: "eshop-tech.app",
        body: "The demo store on which we test every release before it reaches customers, loaded with a catalog of 100,000 products.",
        facts: ["100,000 products", "server response under 0.2 s", "SEO 100"],
      },
    ],
    comingSoon: {
      kind: "Live store",
      title: "The new optiMac online store is live.",
      caseStudy: "Case study",
      logoAlt: "optiMac",
    },
    inProgress: { kind: "Live store", title: "The new PI Medical online store is live.", name: "PI Medical" },
    preview: "See the store in progress",
    current: "The current store",
    open: "Open",
    quote:
      "“It is so fast that I do not have time to blink. I make hundreds of product updates in under a second. The migration was simple: the old customers were moved without noticing anything. I have a technology that lets me grow to the size of my catalog. It is like having your own platform, with real technical support behind it.”",
    quoteName: "Elena Săulescu",
    quoteAlt: "Elena Săulescu, biotu.ro",
  },
  partners: {
    eyebrow: "Integrations and partners",
    title: "What is connected and **who we work with**.",
    cards: [
      {
        title: "In the platform",
        body: "Stripe and Netopia for online payments, Innoship for shipping labels (AWB) generated automatically when the order is placed, with any courier, e-Factura XML (Romanian e-invoicing) for the SPV tax portal, a Google Merchant feed generated automatically, Sign in with Google, supplier feeds.",
      },
      {
        title: "Disivo",
        tag: "Extra service: prices optimised against the competition",
        body: "Dynamic pricing for large catalogs: competitor monitoring, margin rules and AI-driven price strategy. Reseller offer for Vendy Stack customers.",
      },
      {
        title: "TiD iT®",
        href: "https://tid.it.com/",
        tag: "Extra service: cybersecurity",
        body: "TiD iT® is an IT security company that protects small businesses and families on 5 layers: network, devices, users, advanced parental control and backup.",
      },
      {
        title: "Cyber Micro Services",
        tag: "Extra service: mobile app publishing",
        body: "Mobile app publishing: the Vendy Stack store also reaches customers as an app on their phone.",
      },
    ],
    note: {
      text: "Agency or developer? You bring the client, Vendy Stack delivers the platform, and you earn a recurring percentage of the subscription of every store you bring.",
      link: "Let's talk",
      href: "/en/contact",
      after: ".",
    },
  },
  blog: {
    eyebrow: "From the blog",
    title: "What we learned building fast stores.",
    description: "Practical guides on speed, indexing, SEO and dropshipping, with examples from real stores.",
    all: "All articles",
    read: "Read the article",
  },
};

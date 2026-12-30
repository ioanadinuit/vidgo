import type { KeywordCluster } from "@/lib/seo-keywords";

/**
 * Shape of the per-language copy. One object per page plus `common` for the
 * chrome (header, footer, CTA, 404). Titles that highlight a phrase use
 * `**phrase**`; the views render that with <Highlight>.
 */

export interface TextLink {
  text: string;
  href: string;
}

/** A sentence with one inline link: `text` <link>`link`</link> `after`. */
export interface LinkedSentence {
  text: string;
  link: string;
  href: string;
  after: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface CommonContent {
  site: {
    tagline: string;
    description: string;
  };
  breadcrumbHome: string;
  nav: TextLink[];
  header: {
    homeLabel: string;
    menuLabel: string;
    bookDemo: string;
  };
  mobile: {
    open: string;
    close: string;
    bookDemo: string;
  };
  /** The language switch as shown on pages of THIS language: it points to the other one. */
  switchTo: {
    code: string;
    label: string;
  };
  footer: {
    blurb: string;
    groups: { title: string; links: TextLink[] }[];
    copyright: string;
    /** Legal identification of the company behind the product. */
    company: string;
    founder: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    bookDemo: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    links: TextLink[];
  };
}

export interface HomeContent {
  keywords: KeywordCluster[];
  badge: string;
  headline: string;
  subline: string;
  bookDemo: string;
  seePlatform: TextLink;
  heroAlt: string;
  metrics: { value: string; label: string }[];
  services: { title: string; subtitle: string; items: string[] };
  pillars: {
    eyebrow: string;
    title: string;
    chart: { value: string; label: string; caption: string };
    items: { title: string; body: string }[];
    verify: string;
  };
  marketing: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string; chips?: string[] }[];
    live: {
      title: string;
      badge: string;
      searchedLabel: string;
      viewedLabel: string;
      searched: { name: string; count: number }[];
      viewed: { name: string; count: number }[];
    };
  };
  flow: {
    eyebrow: string;
    title: string;
    description: string;
    center: string;
    forwardLabel: string;
    returnLabel: string;
    forward: string[];
    back: string[];
    note: string;
  };
  simple: {
    eyebrow: string;
    title: string;
    description: string;
    tangle: string;
    clean: string;
    nodes: string[];
  };
  pricing: { title: string; body: string };
  stack: { techTitle: string; tech: string[]; integrationsTitle: string; integrations: string[] };
  migration: { eyebrow: string; title: string; items: { title: string; body: string }[]; figureAlt: string };
  founder: {
    eyebrow: string;
    name: string;
    role: string;
    lead: string;
    body: string[];
    facts: string[];
    photoAlt: string;
    article: TextLink;
    more: TextLink;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    description: string;
    items: { kind: string; name: string; body: string; facts: string[] }[];
    comingSoon: { kind: string; title: string; logoAlt: string; caseStudy: string };
    inProgress: { kind: string; title: string; name: string };
    preview: string;
    current: string;
    open: string;
    quote: string;
    quoteName: string;
    quoteAlt: string;
  };
  partners: {
    eyebrow: string;
    title: string;
    cards: { title: string; tag?: string; body: string; href?: string }[];
    note: LinkedSentence;
  };
  blog: { eyebrow: string; title: string; description: string; all: string; read: string };
}

export interface PlatformFeature {
  /** Stable key for the icon; the same in every language. */
  key: string;
  /** Anchor id, localised. */
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  items: string[];
  note?: string;
  /** Optional link to a blog post that explains this feature in depth. */
  related?: TextLink;
}

export interface PlatformContent {
  meta: { title: string; description: string; keywords: KeywordCluster[] };
  schemaDescription: string;
  breadcrumb: string;
  header: { eyebrow: string; title: string; description: string };
  sectionsLabel: string;
  features: PlatformFeature[];
  tech: {
    eyebrow: string;
    title: string;
    description: string;
    cards: { title: string; body: string }[];
    note: LinkedSentence;
  };
}

export interface SecurityContent {
  meta: { title: string; description: string; keywords: KeywordCluster[] };
  breadcrumb: string;
  header: { eyebrow: string; title: string; description: string };
  incidents: {
    eyebrow: string;
    title: string;
    description: string;
    sourceLabel: string;
    items: { when: string; what: string; severity: string; body: string; href: string }[];
  };
  principles: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  honest: {
    eyebrow: string;
    title: string;
    description: string;
    items: string[];
    note: LinkedSentence;
  };
}

export interface AboutContent {
  meta: { title: string; description: string };
  breadcrumb: string;
  header: { eyebrow: string; title: string; description: string };
  photoAlt: string;
  role: string;
  title: string;
  p1: string;
  p2: string;
  linkedin: string;
  stats: Stat[];
  principles: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  press: {
    /** Anchor id, localised. */
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    article: {
      outlet: string;
      kind: string;
      title: string;
      body: string;
      date: string;
      dateLabel: string;
      href: string;
      image: string;
      imageAlt: string;
      cta: string;
    };
    interview: { outlet: string; kind: string; title: string; body: string; date: string; dateLabel: string; href: string; cta: string };
    video: {
      outlet: string;
      kind: string;
      title: string;
      body: string;
      youtubeId: string;
      href: string;
      poster: string;
      posterAlt: string;
      play: string;
      cta: string;
    };
  };
}

export interface ContactContent {
  meta: { title: string; description: string };
  breadcrumb: string;
  header: { eyebrow: string; title: string; description: string };
  channels: { title: string; body: string; cta?: string; target: "email" | "phone" | "start" }[];
  linkedin: string;
}

export interface BlogUiContent {
  breadcrumb: string;
  readArticle: string;
  back: string;
  tocLabel: string;
  tocTitle: string;
}

export interface BlogListing {
  title: string;
  description: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  /** Pre-serialised schema.org Blog block. */
  jsonLd: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  author: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  image: string;
  eyebrow: string;
  heading: string;
  dekHtml: string;
  byline: string;
  date: string;
  dateLabel: string;
  readTime: string;
  coverAlt: string;
  cardAlt: string;
  category: string;
  cardTitle: string;
  excerpt: string;
  toc: { id: string; label: string }[];
  /** Pre-serialised schema.org blocks (BlogPosting + BreadcrumbList). */
  jsonLd: string[];
  bodyHtml: string;
}

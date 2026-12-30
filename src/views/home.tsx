import { PressCards } from "@/components/press-cards";
import { LatestPosts } from "@/components/latest-posts";
import { Fragment } from "react";
import Link from "next/link";
import {
  ActivityIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CalendarClockIcon,
  CheckIcon,
  CpuIcon,
  GaugeIcon,
  MailIcon,
  MegaphoneIcon,
  PaletteIcon,
  PlugZapIcon,
  ServerIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  SparklesIcon,
  WalletIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/section-heading";
import { CtaSection } from "@/components/cta-section";
import { Highlight } from "@/components/highlight";
import { GrowthChart } from "@/components/growth-chart";
import { LiveTracking } from "@/components/live-tracking";
import { RelaxFigure } from "@/components/relax-figure";
import { Reveal } from "@/components/reveal";
import { FlowWheel } from "@/components/flow-wheel";
import { TangleCompare } from "@/components/tangle-compare";
import { AuroraBackground } from "@/components/velora/aurora-background";
import { BlurFade } from "@/components/velora/blur-fade";
import { Marquee } from "@/components/velora/marquee";
import { BorderBeam } from "@/components/velora/border-beam";
import { GridPattern } from "@/components/velora/grid-pattern";
import { ScrollProgress } from "@/components/velora/scroll-progress";
import { SpotlightCard } from "@/components/velora/spotlight-card";
import { getContent, localePath, startUrl, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { stripDiacritics } from "@/lib/text";

const RO_PATH = "/";

const portfolioUrls = [siteConfig.reference, siteConfig.demo100k];

const serviceIcons = [
  <ShoppingCartIcon key="platform" className="size-6" />,
  <PaletteIcon key="design" className="size-6" />,
  <MegaphoneIcon key="marketing" className="size-6" />,
  <PlugZapIcon key="integrations" className="size-6" />,
];

const pillarIcons = [
  <GaugeIcon key="speed" className="size-6" />,
  <CpuIcon key="tech" className="size-6" />,
  <ShieldCheckIcon key="security" className="size-6" />,
  <ServerIcon key="servers" className="size-6" />,
];

const marketingIcons = [
  <MegaphoneIcon key="pixels" className="size-6" />,
  <ActivityIcon key="tracking" className="size-6" />,
  <SparklesIcon key="modern" className="size-6" />,
  <MailIcon key="emails" className="size-6" />,
];

const partnerIcons = [
  <PlugZapIcon key="platform" className="size-6" />,
  <img key="disivo" src="/assets/partners/disivo.webp" alt="Disivo" width={96} height={24} loading="lazy" className="box-content h-6 w-auto rounded-md dark:bg-white dark:px-2 dark:py-1" />,
  <img key="tid" src="/assets/partners/tid-it.svg" alt="TiD iT" width={122} height={40} loading="lazy" className="box-content h-10 w-auto rounded-md bg-[#0E1220] px-3 py-2 dark:bg-transparent dark:p-0" />,
  <Fragment key="cybermicro">
    <img src="/assets/partners/cybermicro-light.jpg" alt="Cyber Micro Services" width={473} height={377} loading="lazy" className="h-16 w-auto rounded-md dark:hidden" />
    <img src="/assets/partners/cybermicro-dark.png" alt="Cyber Micro Services" width={946} height={754} loading="lazy" className="hidden h-16 w-auto dark:block" />
  </Fragment>,
];

const PAGESPEED_URL = "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Feshop-tech.app%2F&form_factor=mobile";

export function HomeView({ locale }: { locale: Locale }) {
  const t = getContent(locale).home;
  const portfolioId = localePath(locale, "/#portofoliu").split("#")[1];

  return (
    <main id="main-content" className="site-page relative">
      <noscript>
        <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      <ScrollProgress />
      <SiteHeader locale={locale} roPath={RO_PATH} />

      {/* Hero */}
      <section className="home-hero relative overflow-hidden">
        <AuroraBackground intensity="subtle" />
        <GridPattern
          width={48}
          height={48}
          className="fill-transparent stroke-border/60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        />
        <div className="hero-grid relative mx-auto max-w-6xl px-4 lg:px-8">
          <div className="hero-content">
            <BlurFade delay={0} direction="down">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-sm backdrop-blur">
                <span className="flex size-5 items-center justify-center rounded-full bg-go text-go-foreground">
                  <ArrowUpIcon className="size-3.5" />
                </span>
                <span className="font-medium">{t.badge}</span>
              </span>
            </BlurFade>

            <h1 className="hero-title mt-6 font-semibold tracking-tight text-balance">
              <Highlight text={t.headline} />
            </h1>

            <BlurFade delay={0.35}>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground text-pretty">{t.subline}</p>
            </BlurFade>

            <BlurFade delay={0.5}>
              <div className="mt-8 flex flex-wrap items-center justify-start gap-4">
                <Button size="lg" className="bg-go text-go-foreground hover:bg-go/90" asChild>
                  <a href={startUrl(locale)} rel="noopener" target="_blank">
                    <CalendarClockIcon />
                    {t.bookDemo}
                  </a>
                </Button>
                <Button variant="ghost" size="lg" asChild>
                  <Link href={t.seePlatform.href}>
                    {t.seePlatform.text}
                    <ArrowRightIcon />
                  </Link>
                </Button>
              </div>
            </BlurFade>
          </div>
          <BlurFade className="hero-visual" delay={0.15} offset={16}>
            <div className="relative mx-auto w-full">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-brand-from via-brand-via to-brand-to opacity-20 blur-3xl"
              />
              <div className="relative">
                <img
                  src="/assets/hero-laptop-en-ewhite.png"
                  alt={t.heroAlt}
                  width={1597}
                  height={985}
                  className="block w-full"
                  fetchPriority="high"
                />
              </div>
            </div>
          </BlurFade>

          <div className="hero-stats grid grid-cols-2 gap-6 lg:grid-cols-4">
            {t.metrics.map((metric, i) => (
              <Reveal key={metric.label} delay={300 + i * 280}>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-bold tracking-tight lg:text-4xl">{metric.value}</span>
                  <span className="text-base text-muted-foreground">{metric.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Main services */}
      <section className="border-y border-border/40 py-10 lg:py-12" aria-labelledby="main-services">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 id="main-services" className="text-center font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">
            {stripDiacritics(t.services.title)}
          </h2>
          <Reveal from="up" delay={100}>
            <p className="home-title mt-3 text-center font-semibold tracking-tight text-balance text-[#B84300] dark:text-[#FD873E]">
              {t.services.subtitle}
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.items.map((item, i) => (
              <li key={item}>
                <Reveal delay={350 + i * 200} className="h-full">
                  <div className="flex h-full items-center gap-4 rounded-2xl border bg-card p-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{serviceIcons[i]}</span>
                    <span className="text-lg font-semibold leading-snug text-balance">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing band */}
      <section className="band-orange text-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:flex-row sm:justify-center sm:text-left lg:px-8 lg:py-12">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#0E1220] text-white">
            <WalletIcon className="size-7" />
          </span>
          <div>
            <h2 className="home-title font-semibold tracking-tight text-balance">{t.pricing.title}</h2>
            <p className="mt-1 text-lg text-muted-foreground">{t.pricing.body}</p>
          </div>
        </div>
      </section>

      {/* Technology and integrations */}
      <section className="border-b border-border/40 py-10">
        <div className="mx-auto max-w-6xl space-y-8 px-4 lg:px-8">
          <div>
            <p className="mb-5 text-center text-base text-muted-foreground">{t.stack.techTitle}</p>
            <Marquee pauseOnHover className="[--duration:34s]">
              {t.stack.tech.map((item) => (
                <span key={item} className="tech-word mx-8 text-muted-foreground/70 transition-colors hover:text-foreground">
                  {item}
                </span>
              ))}
            </Marquee>
          </div>
          <div>
            <p className="mb-5 text-center text-base text-muted-foreground">{t.stack.integrationsTitle}</p>
            <Marquee reverse pauseOnHover className="[--duration:34s]">
              {t.stack.integrations.map((item) => (
                <span key={item} className="tech-word mx-8 text-muted-foreground/70 transition-colors hover:text-foreground">
                  {item}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Performance */}
      <section id={localePath(locale, "/#platforma").split("#")[1]} className="relative section-space">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.pillars.eyebrow} title={<Highlight text={t.pillars.title} />} />
          <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
            <BlurFade direction="right">
              <GrowthChart value={t.pillars.chart.value} label={t.pillars.chart.label} caption={t.pillars.chart.caption} />
            </BlurFade>
            <ul className="space-y-6">
              {t.pillars.items.map((item, i) => (
                <BlurFade key={item.title} delay={i * 0.08}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{pillarIcons[i]}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.body}</p>
                      {i === 0 ? (
                        <a href={PAGESPEED_URL} rel="noopener" target="_blank" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                          {t.pillars.verify}
                          <ArrowUpRightIcon className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </li>
                </BlurFade>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Marketing */}
      <section className="relative section-space border-t border-border/40">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.marketing.eyebrow} title={<Highlight text={t.marketing.title} />} />
          <div className="mt-10 grid items-stretch gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
            <ul className="space-y-6">
              {t.marketing.items.map((item, i) => (
                <Reveal key={item.title} from="top" delay={i * 350}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{marketingIcons[i]}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-balance">{item.title}</h3>
                      {item.body ? <p className="mt-1 text-muted-foreground">{item.body}</p> : null}
                      {item.chips ? (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {item.chips.map((chip) => (
                            <li key={chip} className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-sm font-medium">
                              {chip}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal from="top" delay={1400} className="h-full">
              <LiveTracking {...t.marketing.live} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Order flow */}
      <section className="section-bright section-space">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.flow.eyebrow} title={<Highlight text={t.flow.title} />} description={t.flow.description} />
          <BlurFade delay={0.1}>
            <div className="mt-4 md:mt-0">
              <FlowWheel
                center={t.flow.center}
                forwardLabel={t.flow.forwardLabel}
                returnLabel={t.flow.returnLabel}
                forward={t.flow.forward}
                back={t.flow.back}
                note={t.flow.note}
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* No complexity */}
      <section className="relative section-space">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading className="title-lines" eyebrow={t.simple.eyebrow} title={<Highlight text={t.simple.title} />} description={t.simple.description} />
          <BlurFade delay={0.1}>
            <div className="mt-10 lg:mt-12">
              <TangleCompare tangle={t.simple.tangle} clean={t.simple.clean} nodes={t.simple.nodes} />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Migration */}
      <section className="section-bright section-space">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <BlurFade direction="right">
            <RelaxFigure label={t.migration.figureAlt} />
          </BlurFade>
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">{stripDiacritics(t.migration.eyebrow)}</span>
            <h2 className="home-title mt-3 font-semibold tracking-tight text-balance">
              <Highlight text={t.migration.title} />
            </h2>
            <ul className="mt-8 space-y-6">
              {t.migration.items.map((item, i) => (
                <BlurFade key={item.title} delay={i * 0.08}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <CheckIcon className="size-4" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.body}</p>
                    </div>
                  </li>
                </BlurFade>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id={portfolioId} className="relative scroll-mt-20 section-space">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.portfolio.eyebrow} title={<Highlight text={t.portfolio.title} />} description={t.portfolio.description} />
          <div className="mt-10 lg:mt-12 grid gap-6 md:grid-cols-2">
            {t.portfolio.items.map((item, i) => (
              <BlurFade key={portfolioUrls[i]} delay={i * 0.1}>
                <SpotlightCard className="flex h-full flex-col p-8">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">
                    {stripDiacritics(item.kind)}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">{item.name}</h3>
                  <p className="mt-3 flex-1 text-muted-foreground">{item.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2 text-xs">
                    {item.facts.map((fact) => (
                      <li key={fact} className="rounded-full border px-3 py-1 text-muted-foreground">
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button variant="outline" asChild>
                      <a href={portfolioUrls[i]} rel="noopener" target="_blank">
                        {t.portfolio.open} {item.name}
                        <ArrowRightIcon />
                      </a>
                    </Button>
                  </div>
                </SpotlightCard>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.2}>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#64B846]/40 bg-[#F7F4EE] p-8 text-[#1E1E1E]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#64B846]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F7420]">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#64B846] opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#64B846]" />
                    </span>
                    {t.portfolio.comingSoon.kind}
                  </span>
                  <h3 className="mt-4 font-semibold text-xl leading-snug text-balance">{t.portfolio.comingSoon.title}</h3>
                </div>
                <div>
                  <div className="flex h-10 items-center"><img src="/assets/optimac-logo.png" alt={t.portfolio.comingSoon.logoAlt} width={213} height={44} loading="lazy" className="h-9 w-auto" /></div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="https://optimac.ro"
                      rel="noopener"
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-full border border-[#64B846]/60 px-4 py-2 text-sm font-semibold text-[#2F7420] transition-colors hover:bg-black/5"
                    >
                      {t.portfolio.current}
                      <ArrowUpRightIcon className="size-4" />
                    </a>
                    <a
                      href="https://optimac-qngg.vidgotech.com/"
                      rel="noopener"
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-full bg-[#2F7420] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {t.portfolio.preview}
                      <ArrowUpRightIcon className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#174B9A]/30 bg-white p-8 text-[#0E1220]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#174B9A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#174B9A]">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#174B9A] opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-[#174B9A]" />
                    </span>
                    {t.portfolio.inProgress.kind}
                  </span>
                  <h3 className="mt-4 font-semibold text-xl leading-snug text-balance">{t.portfolio.inProgress.title}</h3>
                </div>
                <div>
                  <div className="flex h-10 items-center"><span className="text-xl font-bold tracking-tight text-[#174B9A]">{t.portfolio.inProgress.name}</span></div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="https://pimedical.ro"
                      rel="noopener"
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-full bg-[#174B9A] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {t.portfolio.open} pimedical.ro
                      <ArrowUpRightIcon className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={0.25}>
            <figure className="relative mt-6 overflow-hidden rounded-2xl border bg-card p-8 lg:p-10">
              <BorderBeam size={100} duration={8} colorFrom="#FD6208" colorTo="#174B9A" />
              <blockquote className="text-lg leading-relaxed text-pretty">{t.portfolio.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <img
                  src="/assets/elena-biotu.jpg"
                  alt={t.portfolio.quoteAlt}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="size-14 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{t.portfolio.quoteName}</div>
                  <a href={siteConfig.reference} rel="noopener" target="_blank" className="text-sm text-primary hover:underline">
                    biotu.ro
                  </a>
                </div>
              </figcaption>
            </figure>
          </BlurFade>
        </div>
      </section>

      {/* Founder */}
      <section className="section-bright section-space">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 md:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16 lg:px-8">
          <Reveal from="top" className="md:relative md:min-h-full">
            <img
              src="/assets/ioana-web.jpg"
              alt={t.founder.photoAlt}
              width={600}
              height={600}
              loading="lazy"
              className="mx-auto aspect-square w-full max-w-[18rem] rounded-3xl object-cover object-top shadow-lg md:absolute md:inset-0 md:aspect-auto md:h-full md:max-w-none"
            />
          </Reveal>
          <div>
            <Reveal from="top" delay={80}>
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {stripDiacritics(t.founder.eyebrow)}
              </span>
              <h2 className="home-title mt-3 font-semibold tracking-tight">{t.founder.name}</h2>
              <p className="mt-1 text-muted-foreground">{t.founder.role}</p>
            </Reveal>
            <Reveal from="top" delay={160}>
              <p className="mt-5 border-l-4 border-[#FD6208] pl-4 text-xl font-semibold leading-snug text-balance">{t.founder.lead}</p>
            </Reveal>
            <div className="mt-5 space-y-3 text-pretty">
              {t.founder.body.map((p, i) => (
                <Reveal key={p} from="top" delay={240 + i * 80}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal from="top" delay={240 + t.founder.body.length * 80}>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                {t.founder.facts.map((fact) => (
                  <li key={fact} className="rounded-full border bg-card px-3 py-1 font-medium">
                    {fact}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal from="top" delay={320 + t.founder.body.length * 80}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="outline" asChild>
                  <a href={t.founder.article.href} rel="noopener" target="_blank">
                    {t.founder.article.text}
                    <ArrowUpRightIcon />
                  </a>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href={t.founder.more.href}>
                    {t.founder.more.text}
                    <ArrowRightIcon />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Integrations & partners */}
      <section className="relative section-space">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.partners.eyebrow} title={<Highlight text={t.partners.title} />} />
          <div className="mt-10 lg:mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.partners.cards.map((card, i) => (
              <BlurFade key={card.title} delay={i * 0.12}>
                <SpotlightCard className="flex h-full flex-col p-8">
                  <div className="mb-5 flex h-24 items-center">
                    <div className="flex w-fit items-center rounded-xl bg-primary/10 p-3 text-primary">{partnerIcons[i]}</div>
                  </div>
                  <h3 className="text-lg font-semibold">
                    {card.href ? (
                      <a href={card.href} rel="noopener" target="_blank" className="inline-flex items-center gap-1 hover:text-primary hover:underline">
                        {card.title}
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    ) : (
                      card.title
                    )}
                  </h3>
                  <p className="mt-2 flex-1 text-base text-muted-foreground">{card.body}</p>
                  {card.tag ? (
                    <span className="mt-5 block rounded-lg border border-brand-to/40 bg-brand-to/10 px-3 py-2 text-xs font-medium text-brand-to">
                      {card.tag}
                    </span>
                  ) : null}
                </SpotlightCard>
              </BlurFade>
            ))}
          </div>
          <BlurFade delay={0.3}>
            <p className="mt-8 text-center text-base text-muted-foreground">
              {t.partners.note.text}{" "}
              <Link href={t.partners.note.href} className="mt-4 block text-xl font-semibold text-primary underline-offset-4 hover:underline lg:text-2xl">
                {t.partners.note.link}{t.partners.note.after}
              </Link>
            </p>
          </BlurFade>
        </div>
      </section>

      <section className="section-space" aria-label={getContent(locale).about.press.eyebrow}>
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={getContent(locale).about.press.eyebrow} title={getContent(locale).about.press.title} description={getContent(locale).about.press.description} />
          <div className="mt-10 lg:mt-12"><PressCards locale={locale} /></div>
        </div>
      </section>

      <section className="section-space border-t border-border/40" aria-label={t.blog.eyebrow}>
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <SectionHeading eyebrow={t.blog.eyebrow} title={t.blog.title} description={t.blog.description} />
          <div className="mt-10 lg:mt-12"><LatestPosts locale={locale} readLabel={t.blog.read} /></div>
          <div className="mt-8 text-center">
            <Link href={localePath(locale, "/blog")} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              {t.blog.all}
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <CtaSection locale={locale} />
      <SiteFooter locale={locale} roPath={RO_PATH} />
    </main>
  );
}

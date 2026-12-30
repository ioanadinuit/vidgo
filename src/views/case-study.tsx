import { ArrowDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ZoomFigure } from "@/components/zoom-figure";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { CtaSection } from "@/components/cta-section";
import { CaseSection } from "@/components/case/case-section";
import { ChapterRail } from "@/components/case/chapter-rail";
import { CompareBars } from "@/components/case/compare-bars";
import { ScoreRings } from "@/components/case/score-rings";
import { localePath, type Locale } from "@/lib/i18n";
import Link from "next/link";

export function CaseStudyView({ locale }: { locale: Locale }) {
  const t = (ro: string, en: string) => locale === "ro" ? ro : en;
  const old = "biorganicbubu.ro";
  const next = "biotu.ro · Vendy Stack";
  const detailsLabel = t("Detalii și surse", "Details and sources");

  const chapters = [
    { id: t("rezultate", "results"), label: t("Rezultate", "Results") },
    { id: t("viteza", "speed"), label: t("Viteză", "Speed") },
    { id: "pagespeed", label: "PageSpeed" },
    { id: t("ce-am-facut", "what-we-did"), label: t("Ce am făcut", "What we did") },
    { id: t("costuri", "costs"), label: t("Costuri", "Costs") },
  ];
  const [cResults, cSpeed, cPageSpeed, cWork, cCosts] = chapters;

  return <main id="main-content" className="site-page case-study relative">
    <SiteHeader locale={locale} roPath="/studiu-de-caz" />
    <PageHeader eyebrow={t("Studiu de caz · biotu.ro · Decembrie 2026", "Case study · biotu.ro · December 2026")} title={t("Rezultatele noastre", "Our results")} description={t("Viteza contează înainte de orice marketing. Același comerciant, același catalog, pe magazinul vechi și pe cel nou, construit pe Vendy Stack.", "Speed matters before any marketing. The same merchant, the same catalog, on the old store and on the new one, built on Vendy Stack.")} />
    <div className="mx-auto max-w-6xl px-4 lg:px-8">
      <div className="case-metrics">{[
        [t("5,0%", "5.0%"), t("rată de conversie în ultimele 30 de zile, în creștere", "conversion rate over the last 30 days, and rising")],
        ["> 3%", t("rată medie de conversie, cu site-ul indexat abia din august", "average conversion rate, with the site indexed only since August")],
        [t("3,2×", "3.2×"), t("mai rapid la timpul median de răspuns", "faster median response time")],
        ["−50%", t("costuri operaționale", "operating costs")],
      ].map(([value, label]) => <div key={value}><strong>{value}</strong><p>{label}</p></div>)}</div>

      <div className="chapter-stats case-thesis">
        <div><strong>{t("Softul", "The software")}</strong><p>{t("aduce clienții", "brings the customers")}</p></div>
        <div><strong>{t("Căutările AI", "AI search")}</strong><p>{t("rezultatele afișate îi aduc pe pagină", "its results bring them to the page")}</p></div>
        <div><strong>{t("Viteza", "Speed")}</strong><p>{t("îi menține", "keeps them")}</p></div>
      </div>

      <div className="case-study-transition">
        <Button size="lg" asChild><a href={`#${cResults.id}`}>{t("Vezi studiul de caz", "Explore the case study")}<ArrowDownIcon aria-hidden="true" /></a></Button>
      </div>

      <div className="case-body">
        <ChapterRail chapters={chapters} label={t("Capitolele studiului", "Study chapters")} />
        <div className="case-chapters">
          <CaseSection id={cResults.id} eyebrow={cResults.label} title={t("Rată de conversie de 5% în ultimele 30 de zile", "A 5% conversion rate over the last 30 days")} detailsLabel={detailsLabel}
            takeaway={t("Clienții sunt clienți noi, veniți din social media și din Google.", "The customers are new customers, coming from social media and Google.")}
            details={<p className="case-source">{t("Sursa: statisticile din administrarea biotu.ro, ultimele 30 de zile, decembrie 2026. Rata de conversie = cumpărături confirmate / sesiuni unice.", "Source: the statistics in the biotu.ro admin, the last 30 days, December 2026. Conversion rate = confirmed purchases / unique sessions.")}</p>}>
            <div className="chapter-stats">
              <div><strong>{t("5,0%", "5.0%")}</strong><p>{t("rată de conversie în ultimele 30 de zile", "conversion rate over the last 30 days")}</p></div>
              <div><strong>{"> 3%"}</strong><p>{t("rată medie de conversie de la lansare", "average conversion rate since launch")}</p></div>
              <div><strong>{t("În creștere", "Rising")}</strong><p>{t("tendința ratei de conversie", "the conversion rate trend")}</p></div>
            </div>
            <ul className="case-points">
              <li>{t("Fără coșuri și sesiuni false: sunt filtrate, deci cifrele arată doar vizitatori reali.", "No fake carts or sessions: they are filtered out, so the figures show real visitors only.")}</li>
              <li>{t("Rata de conversie s-a menținut, ca medie, peste 3%, deși site-ul a început să fie indexat abia în august.", "The conversion rate has held above 3% on average, although the site only started being indexed in August.")}</li>
              <li>{t("Căutarea rapidă și filtrele bine puse ajută la descoperirea produselor.", "Fast search and well-placed filters help shoppers discover products.")}</li>
              <li>{t("De la migrare nu s-au făcut modificări majore în conținutul descrierilor.", "No major changes have been made to the description content since the migration.")}</li>
            </ul>
          </CaseSection>

          <CaseSection id={cSpeed.id} eyebrow={cSpeed.label} title={t("Timp de răspuns", "Response time")} detailsLabel={detailsLabel}
            takeaway={t("Răspuns median de 326 ms, față de 1.048 ms: de 3,2 ori mai rapid, la fiecare cerere.", "A median response of 326 ms versus 1,048 ms: 3.2 times faster, on every request.")}
            details={<p className="case-source">{t("Surse: Uptime Kuma, 16 septembrie – 13 octombrie 2026, aproximativ 39.000 de verificări per magazin; test propriu din 13 octombrie 2026, 20 de cereri către pagina principală, câte 5 în paralel. Ambele magazine au răspuns la toate cererile.", "Sources: Uptime Kuma, 16 September – 13 October 2026, approximately 39,000 checks per store; internal test on 13 October 2026, 20 homepage requests in batches of 5 concurrent requests. Both stores responded to every request.")}</p>}>
            <CompareBars oldLabel={old} nextLabel={next} rows={[
              { label: t("Median", "Median"), old: 1048, next: 326, oldText: t("1.048 ms", "1,048 ms"), nextText: "326 ms", delta: t("3,2×", "3.2×") },
              { label: t("95% din răspunsuri, sub", "95% of responses below"), old: 1491, next: 438, oldText: t("1.491 ms", "1,491 ms"), nextText: "438 ms", delta: t("3,4×", "3.4×") },
              { label: t("99% din răspunsuri, sub", "99% of responses below"), old: 2405, next: 516, oldText: t("2.405 ms", "2,405 ms"), nextText: "516 ms", delta: t("4,7×", "4.7×") },
              { label: t("Răspunsuri mai lente de 3 secunde", "Responses slower than 3 seconds"), old: 164, next: 13, oldText: "164", nextText: "13", delta: t("12,6×", "12.6×") },
              { label: t("Primul byte, median (20 de cereri)", "Time to first byte, median (20 requests)"), old: 1.23, next: 0.53, oldText: t("1,23 s", "1.23 s"), nextText: t("0,53 s", "0.53 s"), delta: t("2,3×", "2.3×") },
              { label: t("Pagina completă, median (20 de cereri)", "Full page, median (20 requests)"), old: 1.61, next: 0.63, oldText: t("1,61 s", "1.61 s"), nextText: t("0,63 s", "0.63 s"), delta: t("2,6×", "2.6×") },
            ]} />
          </CaseSection>

          <CaseSection id={cPageSpeed.id} eyebrow="Google PageSpeed" title={t("Scoruri Lighthouse pe pagina principală", "Homepage Lighthouse scores")} detailsLabel={detailsLabel}
            takeaway={t("Pe mobil, pagina este vizibilă complet în 2,7 secunde, nu în 4,6.", "On mobile, the page is fully visible in 2.7 seconds, not 4.6.")}
            details={<p className="case-source">{t("Sursa: pagespeed.web.dev, 13 octombrie 2026 (biotu.ro 11:54, biorganicbubu.ro 11:39). Performanța pe mobil a biotu.ro: remăsurată în noiembrie 2026, după optimizări.", "Source: pagespeed.web.dev, 13 October 2026 (biotu.ro 11:54, biorganicbubu.ro 11:39). biotu.ro mobile performance: measured again in November 2026, after optimisation.")}</p>}>
            <ScoreRings oldLabel={old} nextLabel={next} items={[
              { label: t("Performanță, desktop", "Desktop performance"), old: 84, next: 95 },
              { label: t("Performanță, mobil", "Mobile performance"), old: 66, next: 94 },
            ]} />
            <CompareBars oldLabel={old} nextLabel={next} rows={[
              { label: t("Primul conținut afișat, mobil", "First contentful paint, mobile"), old: 3.8, next: 1.8, oldText: t("3,8 s", "3.8 s"), nextText: t("1,8 s", "1.8 s"), delta: t("−2,0 s", "−2.0 s") },
              { label: t("Pagina vizibilă complet, mobil", "Speed Index, mobile"), old: 4.6, next: 2.7, oldText: t("4,6 s", "4.6 s"), nextText: t("2,7 s", "2.7 s"), delta: t("−1,9 s", "−1.9 s") },
            ]} />
          </CaseSection>

          <CaseSection id={cWork.id} eyebrow={cWork.label} title={t("Estetică, grafică, SEO, AEO și GEO, făcute integral de noi", "Look, graphics, SEO, AEO and GEO, handled entirely by us")} detailsLabel={detailsLabel}
            takeaway={t("Rezultatele afișate în căutările AI aduc clienții pe pagină, iar viteza îi menține.", "The results shown in AI search bring customers to the page, and speed keeps them.")}
            details={<p className="case-source">{t("Sursa: capturi de ecran din 16 octombrie 2026, Google Search (AI Overview) și ChatGPT cu căutare web, aceeași interogare „biotu”. Răspunsurile asistenților AI variază în timp și în funcție de cont; capturile arată rezultatul la data testului.", "Source: screenshots from 16 October 2026, Google Search (AI Overview) and ChatGPT with web search, the same query “biotu”. AI assistant answers vary over time and by account; the screenshots show the result on the test date.")}</p>}>
            <ul className="chapter-tags">{[t("Estetică", "Look"), t("Grafică", "Graphics"), "SEO", "AEO", "GEO"].map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <div className="case-figures case-figures-ai">
              <ZoomFigure src="/assets/case-study-google-ai-overview-biotu.png" width={1453} height={745} zoomLabel={t("Mărește captura", "Zoom the screenshot")}
                title={t("Căutarea „biotu” în", "The search “biotu” in")} accent="Google AI Overview"
                alt={t("Google AI Overview pentru căutarea „biotu”: descrie Biotu.ro ca magazin online românesc și listează categoriile de produse", "Google AI Overview for the search “biotu”: describes Biotu.ro as a Romanian online store and lists its product categories")}
                caption={t("Google AI Overview identifică Biotu.ro și prezintă categoriile de produse preluate din site.", "Google AI Overview identifies Biotu.ro and lists the product categories taken from the site.")} />
              <ZoomFigure src="/assets/case-study-chatgpt-biotu.png" width={960} height={394} zoomLabel={t("Mărește captura", "Zoom the screenshot")}
                title={t("Căutarea „biotu” în", "The search “biotu” in")} accent="ChatGPT"
                alt={t("Conversație ChatGPT: la cuvântul „biotu” asistentul descrie BioTu.ro și spune că site-ul apare primul în rezultate", "ChatGPT conversation: for the word “biotu” the assistant describes BioTu.ro and says the site comes first in the results")}
                caption={t("La căutarea exactă „biotu”, ChatGPT pune site-ul primul în rezultate.", "For the exact search “biotu”, ChatGPT puts the site first in the results.")} />
            </div>
          </CaseSection>

          <CaseSection id={cCosts.id} eyebrow={cCosts.label} title={t("Costuri operaționale reduse cu 50%", "Operating costs cut by 50%")} detailsLabel={detailsLabel}
            takeaway={t("Timpul câștigat merge acum în newslettere și postări.", "The time saved now goes into newsletters and posts.")}>
            <div className="chapter-stats">
              <div><strong>−50%</strong><p>{t("costuri operaționale", "operating costs")}</p></div>
              <div><strong>{t("Newslettere", "Newsletters")}</strong><p>{t("mai mult timp de investit", "more time to invest")}</p></div>
              <div><strong>{t("Postări", "Posts")}</strong><p>{t("mai mult timp de investit", "more time to invest")}</p></div>
            </div>
            <p className="chapter-next">{t("Pasul următor: un demo cu catalogul tău real, în aceeași zi, ca să vezi înainte să decizi.", "Next step: a demo with your real catalog, on the same day, so you can see it before deciding.")}</p>
          </CaseSection>
        </div>
      </div>
      <section className="case-reading"><p className="case-eyebrow">{t("Din blog", "From the blog")}</p><h2>{t("Cum funcționează în detaliu", "How it works in detail")}</h2><ul>{[
        [t("Viteza nu e un scor. Sunt comenzile pe care nu le vezi.", "Speed is not a score. It is the orders you never see."), "/blog/viteza-magazin-online"],
        [t("Robots.txt și indexarea paginilor: ce s-a schimbat", "Robots.txt and page indexing: what changed"), "/blog/cum-s-a-schimbat-indexarea"],
        [t("Dropshipping la scară: 12 furnizori sincronizați", "Dropshipping at scale: 12 suppliers in sync"), "/blog/dropshipping-furnizori-romania"],
        [t("Optimizare SEO pentru magazin online: Google și AI", "SEO for an online store: Google and AI visibility"), "/blog/vizibilitate-google-ai"],
      ].map(([title, roPath]) => <li key={roPath}><Link href={localePath(locale, roPath)}>{title}</Link></li>)}</ul></section>
    </div><CtaSection locale={locale} /><SiteFooter locale={locale} roPath="/studiu-de-caz" />
  </main>;
}

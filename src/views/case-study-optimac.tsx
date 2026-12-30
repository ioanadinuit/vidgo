import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/page-header";
import { CtaSection } from "@/components/cta-section";
import { CaseSection } from "@/components/case/case-section";
import { ChapterRail } from "@/components/case/chapter-rail";
import type { Locale } from "@/lib/i18n";

/**
 * Case study for optimac.ro: what was delivered at launch. Kept to the store, the delivered
 * functions and general results; no commercial terms and no named quotes from the client.
 */
export function CaseStudyOptimacView({ locale }: { locale: Locale }) {
  const t = (ro: string, en: string) => locale === "ro" ? ro : en;
  const detailsLabel = t("Detalii", "Details");
  const roPath = "/studiu-de-caz/optimac";

  const chapters = [
    { id: t("migrare", "migration"), label: t("Migrare", "Migration") },
    { id: "erp", label: "ERP" },
    { id: t("plati-si-livrare", "payments-and-delivery"), label: t("Plăți și livrare", "Payments and delivery") },
    { id: t("magazin", "storefront"), label: t("Magazin", "Storefront") },
    { id: t("securitate", "security"), label: t("Securitate", "Security") },
  ];
  const [cMigration, cErp, cPay, cStore, cSecurity] = chapters;

  return <main id="main-content" className="site-page case-study relative">
    <SiteHeader locale={locale} roPath={roPath} />
    <PageHeader
      eyebrow={t("Studiu de caz · optimac.ro · Decembrie 2026", "Case study · optimac.ro · December 2026")}
      title={t("optimac.ro, migrat din PrestaShop", "optimac.ro, migrated from PrestaShop")}
      description={t(
        "Magazinul online optiMac, optică medicală, a fost migrat din PrestaShop pe Vendy Stack și lansat pe 22 decembrie 2026, cu sistemul ERP, plățile și curierul integrate.",
        "The optiMac online store, a medical optics retailer, was migrated from PrestaShop to Vendy Stack and launched on 22 December 2026, with the ERP system, payments and courier integrated.",
      )}
    />
    <div className="mx-auto max-w-6xl px-4 lg:px-8">
      <div className="case-metrics">{[
        [t("9.120", "9,120"), t("SKU-uri importate", "SKUs imported")],
        ["3", t("surse de date aduse la un singur catalog", "data sources brought into one catalog")],
        [t("Toate", "All"), t("comenzile ajung în sistemul ERP", "orders reach the ERP system")],
        ["301", t("redirecționări de la adresele vechi", "redirects from the old addresses")],
      ].map(([value, label]) => <div key={label}><strong>{value}</strong><p>{label}</p></div>)}</div>

      <div className="case-study-transition">
        <Button size="lg" asChild><a href={`#${cMigration.id}`}>{t("Vezi studiul de caz", "Explore the case study")}<ArrowDownIcon aria-hidden="true" /></a></Button>
        <Button size="lg" variant="outline" asChild><a href="https://optimac.ro" target="_blank" rel="noopener">{t("Deschide optimac.ro", "Open optimac.ro")}<ArrowUpRightIcon aria-hidden="true" /></a></Button>
      </div>

      <div className="case-body">
        <ChapterRail chapters={chapters} label={t("Capitolele studiului", "Study chapters")} />
        <div className="case-chapters">
          <CaseSection id={cMigration.id} eyebrow={cMigration.label} detailsLabel={detailsLabel}
            title={t("9.120 SKU-uri, din trei surse de date", "9,120 SKUs, from three data sources")}
            takeaway={t(
              "Produsele au denumiri și atribute care pot fi citite de un om, în locul codurilor de produs și al codurilor de culoare din surse.",
              "Products have names and attributes a person can read, in place of the product codes and colour codes found in the sources.",
            )}>
            <div className="chapter-stats">
              <div><strong>PrestaShop</strong><p>{t("magazinul de dinainte", "the previous store")}</p></div>
              <div><strong>Clearvis.io</strong><p>{t("sistemul ERP", "the ERP system")}</p></div>
              <div><strong>{t("Furnizori", "Suppliers")}</strong><p>{t("datele primite de la ei", "the data they provided")}</p></div>
            </div>
            <ul className="case-points">
              <li>{t("Au fost migrate produsele, fotografiile, categoriile și producătorii.", "Products, photos, categories and manufacturers were migrated.")}</li>
              <li>{t("Conturile cumpărătorilor au fost migrate cu tot cu parole.", "Shopper accounts were migrated together with their passwords.")}</li>
              <li>{t("Recenziile și comenzile din ultimele 14 zile au fost migrate.", "Reviews and the orders from the last 14 days were migrated.")}</li>
              <li>{t("Adresele vechi duc la cele noi prin redirecționări 301.", "The old addresses lead to the new ones through 301 redirects.")}</li>
            </ul>
          </CaseSection>

          <CaseSection id={cErp.id} eyebrow={cErp.label} detailsLabel={detailsLabel}
            title={t("Integrare cu sistemul ERP Clearvis.io", "Integration with the Clearvis.io ERP system")}
            takeaway={t("Toate comenzile ajung în Clearvis.io.", "All orders reach Clearvis.io.")}>
            <div className="chapter-stats">
              <div><strong>{t("Produse", "Products")}</strong><p>{t("produse, prețuri și stoc", "products, prices and stock")}</p></div>
              <div><strong>{t("Cumpărători", "Shoppers")}</strong><p>{t("cumpărători și consimțăminte", "shoppers and consents")}</p></div>
              <div><strong>{t("Comenzi", "Orders")}</strong><p>{t("comenzile din magazin", "the store's orders")}</p></div>
            </div>
          </CaseSection>

          <CaseSection id={cPay.id} eyebrow={cPay.label} detailsLabel={detailsLabel}
            title={t("Plăți prin Netopia, livrare prin Innoship", "Payments through Netopia, delivery through Innoship")}
            takeaway={t(
              "Plățile se fac pe contul de comerciant al optiMac.",
              "Payments are made on optiMac's own merchant account.",
            )}>
            <ul className="case-points">
              <li>{t("Plată cu cardul prin Netopia.", "Card payment through Netopia.")}</li>
              <li>{t("Apple Pay, Google Pay și Click to Pay, în pagina de plată Netopia.", "Apple Pay, Google Pay and Click to Pay, on the Netopia payment page.")}</li>
              <li>{t("Livrare prin curier, cu integrarea Innoship.", "Courier delivery, through the Innoship integration.")}</li>
              <li>{t("Ridicare din magazinele optiMac, ca puncte de livrare.", "Pick-up from optiMac's own shops, as delivery points.")}</li>
            </ul>
          </CaseSection>

          <CaseSection id={cStore.id} eyebrow={cStore.label} detailsLabel={detailsLabel}
            title={t("Skin cu selecție de lentile", "A skin with lens selection")}
            takeaway={t(
              "Magazinul are un skin propriu, cu selecția lentilelor.",
              "The store has its own skin, with lens selection.",
            )}>
            <ul className="case-points">
              <li>{t("Fiecare banner din slider poate avea o imagine separată pentru telefon.", "Each slider banner can have a separate image for phones.")}</li>
              <li>{t("Etichete configurabile la fiecare produs, afișate pe card; eticheta de reducere apare automat.", "Configurable labels on each product, shown on the card; the discount label appears automatically.")}</li>
              <li>{t("Variantele de culoare ale produsului apar automat pe card.", "The product's colour variants appear on the card automatically.")}</li>
              <li>{t("Bannerele, brandurile, etichetele, voucherele și paginile se administrează din panoul de administrare.", "Banners, brands, labels, vouchers and pages are managed from the admin panel.")}</li>
            </ul>
          </CaseSection>

          <CaseSection id={cSecurity.id} eyebrow={cSecurity.label} detailsLabel={detailsLabel}
            title={t("Cloudflare, instalat și configurat la migrare", "Cloudflare, installed and configured during the migration")}
            takeaway={t(
              "La lansare, un volum mare de accesări automate a fost oprit înainte să ajungă la magazin.",
              "At launch, a large volume of automated requests was stopped before it reached the store.",
            )}>
            <ul className="case-points">
              <li>{t("Magazinul nu avea anterior Cloudflare; a fost instalat și configurat: DNS, caching și securitate.", "The store did not have Cloudflare before; it was installed and configured: DNS, caching and security.")}</li>
              <li>{t("Accesările automate veneau de la servere din Asia și America de Sud și sunt oprite de regulile de protecție Cloudflare.", "The automated requests came from servers in Asia and South America and are stopped by the Cloudflare protection rules.")}</li>
            </ul>
            <p className="chapter-next">{t("Pasul următor: un demo cu catalogul tău real, în aceeași zi, ca să vezi înainte să decizi.", "Next step: a demo with your real catalog, on the same day, so you can see it before deciding.")}</p>
          </CaseSection>
        </div>
      </div>
    </div><CtaSection locale={locale} /><SiteFooter locale={locale} roPath={roPath} />
  </main>;
}

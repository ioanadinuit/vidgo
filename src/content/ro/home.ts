import type { HomeContent } from "@/content/types";

export const home: HomeContent = {
  keywords: ["platform", "erp", "seo", "migration"],
  badge: "La deschidere, pregătit pentru performanță",
  headline: "Tehnologiile companiilor din **Fortune 500**, pentru magazinul tău online.",
  subline: "Menținute din interesul marilor corporații, astfel încât să ofere performanță și securitate superioare.",
  bookDemo: "Solicită un demo gratuit",
  seePlatform: { text: "Vezi tot ce conține", href: "/platforma" },
  heroAlt: "Panoul de administrare Vendy Stack pe laptop: lista de comenzi, cu logoul Vendy Stack",
  metrics: [
    { value: "0", label: "incidente de securitate" },
    { value: "99,99%", label: "disponibilitate" },
    { value: "< 1,5 s", label: "încărcare pe mobil" },
    { value: "0", label: "plugin-uri de întreținut" },
  ],
  services: {
    title: "Servicii principale",
    subtitle: "Un pachet complet, astfel încât tu să te ocupi de afacerea ta.",
    items: ["Platformă e‑commerce", "Website Design", "Marketing", "Integrări complete cu ERP‑uri, CRM‑uri sau alte utilități"],
  },
  pillars: {
    eyebrow: "Performanță",
    title: "Afacerea crește. Aplicația servește **fără întreruperi**.",
    chart: { value: "99,99%", label: "disponibilitate", caption: "Un bun semnal de performanță: magazinul rămâne disponibil pe măsură ce crești." },
    items: [
      {
        title: "Boți și trafic suportate, cu servire sub 1,5 s",
        body: "Clienții sunt serviți într-un timp optim.",
      },
      {
        title: "Tehnologiile companiilor Fortune 500 lucrează pentru tine",
        body: "Așa cum lucrează și pentru marile corporații, care au interesul să le mențină mereu actualizate la ultimele cerințe tehnologice.",
      },
      {
        title: "Securitatea companiilor financiare",
        body: "Asigurată natural, din start. Fără incidentele de securitate din soluțiile și plugin-urile PHP.",
      },
      {
        title: "Servere dedicate, adaptabile nevoilor tale",
        body: "Scalabile când ai nevoie de mai multă putere pentru campanii.",
      },
    ],
    verify: "Verifică singur pe PageSpeed",
  },
  marketing: {
    eyebrow: "Marketing",
    title: "Integrări de marketing care **chiar funcționează**.",
    items: [
      {
        title: "Pixel Google, Pixel Meta și Google Merchant Center",
        body: "Integrate automat.",
      },
      {
        title: "Tracking nativ al celor mai căutate și vizualizate produse",
        body: "Live, direct în panoul de administrare.",
      },
      {
        title: "Modern, cu AI acolo unde contează",
        body: "",
        chips: ["Completare automată SEO", "Evaluarea elementelor SEO", "Editare web fără cunoștințe tehnice", "Integrare chatbot", "Integrări GEO și AEO"],
      },
      {
        title: "Emailuri automate, direct din platformă",
        body: "Recuperarea coșului abandonat, solicitări de feedback și emailuri de reconectare.",
      },
    ],
    live: {
      title: "Produse urmărite",
      badge: "Live",
      searchedLabel: "Cele mai căutate",
      viewedLabel: "Cele mai vizualizate",
      searched: [
        { name: "Pantofi sport de alergare", count: 184 },
        { name: "Rucsac urban 25 L", count: 142 },
        { name: "Căști wireless", count: 97 },
        { name: "Ceas inteligent", count: 61 },
      ],
      viewed: [
        { name: "Căști wireless", count: 412 },
        { name: "Pantofi sport de alergare", count: 356 },
        { name: "Lampă de birou LED", count: 228 },
        { name: "Rucsac urban 25 L", count: 173 },
      ],
    },
  },
  flow: {
    eyebrow: "Automatizări deterministe",
    title: "De la comandă la expediere, **un singur flux**.",
    description: "Fiecare pas îl pornește automat pe următorul, fie direct din platformă, fie prin integrările cu ERP-ul, fără nicio intervenție manuală. Aplicația știe să facă totul automat, cu respectarea confidențialității datelor.",
    center: "Fără intervenție manuală",
    forwardLabel: "Comanda",
    returnLabel: "Returul, inclus",
    forward: ["Plasare comandă", "Rezervare stoc", "Confirmare plată", "Emitere factură", "Emitere AWB", "Ridicare prin Innoship"],
    back: ["Retur electronic", "Realocare stoc", "Factură de retur", "Rambursare automată*"],
    note: "* Rambursarea automată funcționează la plățile prin Stripe.",
  },
  simple: {
    eyebrow: "Fără complexitate",
    title: "Integrare completă cu plăți, curieri,\nfacturi, marketplace, furnizori și **ERP**.",
    description: "Fără plugin-uri. Totul vine inclus, din prima zi.",
    tangle: "Upgrade-uri și integrări complicate",
    clean: "Fără plugin-uri, totul inclus",
    nodes: ["Plăți", "Curieri", "Facturi", "Marketplace", "Furnizori", "ERP"],
  },
  pricing: {
    title: "Prețuri predictibile, fără costuri tranzacționale.",
    body: "Știi costul dinainte.",
  },
  stack: {
    techTitle: "Tehnologiile din platformă",
    tech: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "jOOQ", "Liquibase", "HashiCorp Vault", "Nuxt", "Vue", "Docker", "Cloudflare"],
    integrationsTitle: "Integrări făcute în platformă, nu cumpărate ca plugin",
    integrations: ["Google Merchant", "eMAG", "Stripe", "Netopia", "e-Factura (XML UBL)", "Innoship", "Sign in with Google", "Meta Pixel", "Disivo", "Hetzner", "Scaleway"],
  },
  migration: {
    eyebrow: "Migrare",
    title: "Migrare ușoară, **fără bătăi de cap**.",
    items: [
      {
        title: "Ne ocupăm noi de tot",
        body: "Migrare de produse, funcționalități existente deja testate, integrări cu furnizorii, testări înainte de lansare. Îți punem site-ul înapoi GRATIS, într-o lună, dacă nu îți place.",
      },
      {
        title: "Vizibil pentru tine din prima zi",
        body: "Urmărești live magazinul în lucru.",
      },
      {
        title: "0 pierderi pe SEO",
        body: "La noi, SEO și prezența în Google se optimizează la migrare, pentru creștere. Linkurile vechi se păstrează.",
      },
    ],
    figureAlt: "Un om se relaxează pe șezlong, cu o băutură în mână, cât timp are loc migrarea",
  },
  founder: {
    eyebrow: "Cine construiește Vendy Stack",
    name: "Ioana Dinu",
    role: "Fondatoare Vendy Stack",
    lead: "Primești consultanță tehnică de la o echipă completă, condusă de un expert în IT.",
    body: [
      "Programez de la 14 ani și am 15 ani de experiență în dezvoltare software. Am terminat Informatica la Universitatea Babeș-Bolyai, cu licența pe tehnologii AI, și un master în sisteme distribuite.",
      "La Jumbo, în Olanda, am lucrat pe retail online și m-am specializat în comerț electronic la scară mare.",
      "Am pornit Vendy Stack în 2023, ca platforma pe care comercianții mari nu o găseau: fără plugin-uri, întreținută de cine a scris-o.",
    ],
    facts: ["15 ani de experiență", "Licență pe tehnologii AI", "Retail online la Jumbo, Olanda", "Babeș-Bolyai, Cluj"],
    photoAlt: "Ioana Dinu, fondatoarea Vendy Stack",
    article: {
      text: "Citește interviul de pe start-up.ro",
      href: "https://start-up.ro/de-la-stocurile-jumbo-la-propriul-startup-cum-a-construit-ioana-dinu-platforma-de-e-commerce-vidgo/",
    },
    more: { text: "Mai multe despre mine", href: "/despre" },
  },
  portfolio: {
    eyebrow: "Portofoliu",
    title: "Magazine care rulează pe **Vendy Stack**.",
    description: "Deschide-le și folosește-le ca un cumpărător obișnuit.",
    items: [
      {
        kind: "Magazin în funcțiune",
        name: "biotu.ro",
        body: "Magazin de produse bio și naturale, migrat de pe PrestaShop cu produse, comenzi și clienți, fără să oprească vânzările.",
        facts: ["peste 7.000 de produse", "domeniu nou din mai 2026", "SEO 100/100"],
      },
      {
        kind: "Mediul de test",
        name: "eshop-tech.app",
        body: "Magazinul demo pe care testăm fiecare versiune înainte să ajungă la clienți, încărcat cu un catalog de 100.000 de produse.",
        facts: ["100.000 de produse", "răspuns server sub 0,2 s", "SEO 100"],
      },
    ],
    comingSoon: {
      kind: "Magazin în funcțiune",
      title: "Noul magazin online optiMac este live.",
      caseStudy: "Studiu de caz",
      logoAlt: "optiMac",
    },
    inProgress: { kind: "Magazin în funcțiune", title: "Noul magazin online PI Medical este live.", name: "PI Medical" },
    preview: "Vezi magazinul în lucru",
    current: "Magazinul actual",
    open: "Deschide",
    quote:
      "„E atât de rapidă că nu apuc să clipesc. Fac sute de actualizări de produse în sub o secundă. Migrarea a fost simplă: clienții vechi au fost mutați fără să observe nimic. Am o tehnologie care îmi permite să cresc la nivelul catalogului meu. E ca și cum ai avea propria platformă, cu sprijin tehnic real în spate.”",
    quoteName: "Elena Săulescu",
    quoteAlt: "Elena Săulescu, biotu.ro",
  },
  partners: {
    eyebrow: "Integrări și parteneri",
    title: "Ce e conectat și **cu cine lucrăm**.",
    cards: [
      {
        title: "În platformă",
        body: "Stripe și Netopia pentru plăți online, Innoship pentru AWB-uri generate automat la plasarea comenzii, cu orice curier, XML e-Factura pentru SPV, feed Google Merchant generat automat, Sign in with Google, feed-uri de furnizori.",
      },
      {
        title: "Disivo",
        tag: "Serviciu extra: prețuri optimizate față de concurență",
        body: "Prețuri dinamice pentru cataloage mari: monitorizarea concurenței, reguli de marjă și strategie de preț cu AI. Ofertă de reseller pentru clienții Vendy Stack.",
      },
      {
        title: "TiD iT®",
        href: "https://tid.it.com/",
        tag: "Serviciu extra: securitate cibernetică",
        body: "TiD iT® este o firmă de Securitate iT care protejează firmele mici și familiile pe 5 straturi: rețea, dispozitive, utilizatori, control parental avansat și backup.",
      },
      {
        title: "Cyber Micro Services",
        tag: "Serviciu extra: publicarea aplicației mobile",
        body: "Publicarea de aplicații mobile: magazinul Vendy Stack ajunge și ca aplicație pe telefon.",
      },
    ],
    note: {
      text: "Agenție sau dezvoltator? Aduci clientul, Vendy Stack livrează platforma, iar tu încasezi un procent recurent din abonamentul fiecărui magazin adus.",
      link: "Hai să vorbim",
      href: "/contact",
      after: ".",
    },
  },
  blog: {
    eyebrow: "Din blog",
    title: "Ce am învățat construind magazine rapide.",
    description: "Ghiduri practice despre viteză, indexare, SEO și dropshipping, cu exemple din magazine reale.",
    all: "Toate articolele",
    read: "Citește articolul",
  },
};

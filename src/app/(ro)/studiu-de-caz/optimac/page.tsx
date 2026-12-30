import { CaseStudyOptimacView } from "@/views/case-study-optimac";
import { alternatesFor } from "@/lib/metadata";
export const metadata = { title: "Studiu de caz: optimac.ro, migrat din PrestaShop", description: "Studiu de caz optimac.ro: 9.120 SKU-uri migrate din PrestaShop, integrare cu sistemul ERP Clearvis.io, plăți prin Netopia și livrare prin Innoship.", alternates: alternatesFor("ro", "/studiu-de-caz/optimac"), openGraph: { type: "website", url: "/studiu-de-caz/optimac", title: "Vendy Stack · studiu de caz optimac.ro" } };
export default function Page() { return <CaseStudyOptimacView locale="ro" />; }

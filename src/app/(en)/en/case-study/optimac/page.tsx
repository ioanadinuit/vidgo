import { CaseStudyOptimacView } from "@/views/case-study-optimac";
import { alternatesFor } from "@/lib/metadata";
export const metadata = { title: "Case study: optimac.ro, migrated from PrestaShop", description: "optimac.ro case study: 9,120 SKUs migrated from PrestaShop, integration with the Clearvis.io ERP system, payments through Netopia and delivery through Innoship.", alternates: alternatesFor("en", "/studiu-de-caz/optimac"), openGraph: { type: "website", url: "/en/case-study/optimac", title: "Vendy Stack · optimac.ro case study" } };
export default function Page() { return <CaseStudyOptimacView locale="en" />; }

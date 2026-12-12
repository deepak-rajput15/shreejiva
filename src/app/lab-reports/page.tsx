import { BATCH_REPORTS, SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LabLookupClient } from "@/components/LabLookupClient";

export const metadata = buildPageMetadata({
  title: `NABL Lab Reports & Batch Purity Lookup | ${SITE_CONFIG.companyName}`,
  description:
    "Verify batch-wise NABL laboratory purity reports for Shreejiva Enterprises A2 Gir Cow Bilona Ghee and Shuddha Murrah Buffalo Bilona Ghee—RM value, Polenske value & butyric acid.",
  path: "/lab-reports",
  keywords: [
    "Shreejiva ghee lab report",
    "NABL tested A2 ghee India",
    "Reichert Meissl value ghee",
    "pure ghee certificate",
  ],
});

export default function LabReportsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "NABL Lab Reports", path: "/lab-reports" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl space-y-3 mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
          Radical Purity Accountability
        </p>
        <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl">
          NABL Accredited Batch Lab Certificates
        </h1>
        <p className="text-base leading-relaxed text-[#5c5346]">
          Every batch bottled by {SITE_CONFIG.companyName} (FSSAI Lic.{" "}
          {SITE_CONFIG.fssaiLicense}) is tested at independent NABL-accredited
          analytical laboratories for Reichert-Meissl (RM) milk-fat authenticity,
          zero palm oil / vegetable fat adulteration, and minimal moisture.
        </p>
      </header>

      <LabLookupClient reports={BATCH_REPORTS} />
    </div>
  );
}

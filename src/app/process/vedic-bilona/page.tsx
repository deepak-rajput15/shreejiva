import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Vedic Bilona Ghee Process (30:1 Method) | ${SITE_CONFIG.companyName}`,
  description:
    "Discover how Shreejiva Enterprises crafts authentic A2 Bilona Ghee from cultured whole curd using a wooden mathani—and compare Bilona vs commercial cream ghee.",
  path: "/process/vedic-bilona",
  keywords: [
    "Vedic bilona ghee process",
    "bilona ghee vs regular ghee",
    "wooden mathani ghee churning",
    "how A2 ghee is made",
  ],
});

const COMPARISON_ROWS = [
  {
    feature: "Milk Raw Material",
    shreejiva: "100% Free-grazing indigenous A2 Gir cows & Murrah buffaloes",
    commercial: "Mixed crossbred / A1 cow or pooled dairy milk",
  },
  {
    feature: "Fat Extraction Method",
    shreejiva: "Whole milk fermented to probiotic dahi, then churned",
    commercial: "High-speed centrifuge skims raw unfermented cream",
  },
  {
    feature: "Churning Instrument",
    shreejiva: "Bi-directional wooden mathani at cool dawn hours",
    commercial: "Industrial high-RPM steel separators & homogenizers",
  },
  {
    feature: "Milk-to-Ghee Ratio",
    shreejiva: "28–30 Litres A2 Milk per 1 Litre Ghee",
    commercial: "18–20 Litres skimmed cream fraction",
  },
  {
    feature: "Texture & Aroma",
    shreejiva: "Rich golden danedar granules, warm nutty aroma",
    commercial: "Flat waxy paste or artificial essence-enhanced scent",
  },
  {
    feature: "NABL Batch Transparency",
    shreejiva: "Public RM Value (30.8–32.1) & Butyric Acid per batch",
    commercial: "Rarely shared batch-level lab reports",
  },
];

export default function VedicBilonaPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Vedic Bilona Process", path: "/process/vedic-bilona" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
            Ayurvedic Craftsmanship
          </p>
          <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl leading-tight">
            The 30:1 Vedic Bilona Method at{" "}
            <span className="italic text-[#9e6914]">Shreejiva Enterprises</span>
          </h1>
          <p className="text-base leading-relaxed text-[#52493d]">
            True ghee in Ayurveda is never extracted straight from raw milk
            cream. It is born from <strong>Samskara</strong>—transforming pure
            A2 milk into cultured curd in clay pots, churning it clockwise and
            counter-clockwise with a wooden mathani, and slow-simmering the
            fresh makkhan over gentle heat.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/products/a2-gir-cow-bilona-ghee"
              className="inline-flex items-center gap-2 rounded-full bg-[#101914] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#faf6ee] hover:bg-[#1e2f25]"
            >
              Shop A2 Gir Bilona Ghee <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/lab-reports"
              className="inline-flex items-center gap-2 rounded-full border border-[#c68b28] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#101914] hover:bg-[#f3ead8]"
            >
              Verify Lab Reports
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#dfd2b9] shadow-xl">
            <Image
              src="/images/bilona-process.svg"
              alt="Traditional wooden mathani and earthen clay pot used in Shreejiva Bilona ghee process"
              width={960}
              height={720}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <section className="mt-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-[#101914] sm:text-4xl">
            Shreejiva Vedic Bilona vs Industrial Cream Ghee
          </h2>
          <p className="mt-2 text-sm text-[#5c5346] sm:text-base">
            Why batch-churned cultured curd ghee outperforms supermarket cream
            ghee in nutrition, butyric acid, and digestive lightness.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-[#dfd2b9] bg-white shadow-xs">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#101914] text-[#faf6ee]">
              <tr>
                <th className="px-6 py-4 font-display text-lg font-semibold">Parameter</th>
                <th className="px-6 py-4 font-display text-lg font-semibold text-[#e8ba5a]">
                  Shreejiva Vedic Bilona
                </th>
                <th className="px-6 py-4 font-display text-lg font-semibold text-[#b9af9b]">
                  Industrial Cream Ghee
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe5d2]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[#faf6ee]/60">
                  <td className="px-6 py-4 font-semibold text-[#101914]">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4 text-[#1f5c36]">
                    <span className="inline-flex items-start gap-2">
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#2e6b43]" aria-hidden="true" />
                      {row.shreejiva}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#6e6252]">
                    <span className="inline-flex items-start gap-2">
                      <X className="h-4 w-4 shrink-0 mt-0.5 text-[#9a4a3a]" aria-hidden="true" />
                      {row.commercial}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

import { Building2, Gift, ShieldCheck, Truck, FileSpreadsheet } from "lucide-react";
import { SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BulkInquiryForm } from "@/components/BulkInquiryForm";

export const metadata = buildPageMetadata({
  title: `Bulk, HoReCa, Temple & Corporate Gifting Ghee | ${SITE_CONFIG.companyName}`,
  description:
    "Partner with Shreejiva Enterprises for bulk 5L & 15kg pure A2 Cow Ghee, Murrah Buffalo Ghee, temple prasad contracts, Ayurvedic clinics, and festive corporate hampers.",
  path: "/bulk-orders",
  keywords: [
    "bulk A2 cow ghee supplier India",
    "wholesale desi ghee Uttar Pradesh Bulandshahr",
    "corporate Diwali ghee gift hampers",
    "temple prasad pure ghee supplier",
  ],
});

export default function BulkOrdersPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Bulk & B2B Orders", path: "/bulk-orders" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
            Institutional & B2B Trade Desk
          </p>
          <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl leading-tight">
            Wholesale Pure Ghee &{" "}
            <span className="italic text-[#9e6914]">Bespoke Gifting</span>
          </h1>
          <p className="text-base leading-relaxed text-[#52493d]">
            Shreejiva Enterprises partners directly with heritage sweetmakers,
            5-star hospitality kitchens, temple trusts, Panchakarma clinics, and
            corporate gifting teams across India.
          </p>

          <ul className="space-y-4 pt-2">
            <li className="flex items-start gap-3">
              <Building2 className="h-5 w-5 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#101914]">
                  HoReCa & Mithai 5L / 15kg Packs
                </h2>
                <p className="text-xs text-[#5c5346]">
                  Consistent granular danedar aroma and batch-level RM certificates
                  for culinary excellence.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Gift className="h-5 w-5 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#101914]">
                  Diwali & Wedding Glass Hampers
                </h2>
                <p className="text-xs text-[#5c5346]">
                  Custom brass-lid glass jars with monogrammed sleeve branding for
                  high-recall luxury gifting.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FileSpreadsheet className="h-5 w-5 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#101914]">
                  Full GST Billing & NABL Dossier
                </h2>
                <p className="text-xs text-[#5c5346]">
                  Clean tax invoicing, FSSAI compliance documentation, and
                  dedicated account dispatch.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Truck className="h-5 w-5 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#101914]">
                  Pan-India & Export Dispatch
                </h2>
                <p className="text-xs text-[#5c5346]">
                  Insured palletized logistics from our Bulandshahr, Uttar Pradesh facility.
                </p>
              </div>
            </li>
          </ul>

          <div className="rounded-2xl border border-[#dfd2b9] bg-[#f3ead8] p-4 text-xs text-[#3c3429] flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#9e6914]" aria-hidden="true" />
            <span>
              Direct Trade Desk: <strong>{SITE_CONFIG.wholesaleEmail}</strong> •{" "}
              {SITE_CONFIG.phone}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <BulkInquiryForm />
        </div>
      </div>
    </div>
  );
}

import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata = buildPageMetadata({
  title: `Contact & Processing Facility | ${SITE_CONFIG.companyName}`,
  description:
    "Contact Shreejiva Enterprises at Building No. 24, Bairal Post Amargarh, Dist. Bulandshahr, Uttar Pradesh for pure A2 Bilona Ghee retail orders, batch verification, and wholesale supply.",
  path: "/contact",
  keywords: [
    "Shreejiva Enterprises contact",
    "Shreejiva Enterprises Bulandshahr address",
    "pure ghee supplier Bairal Amargarh Bulandshahr Uttar Pradesh",
  ],
});

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
            Bulandshahr Heritage Facility
          </p>
          <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl">
            Connect with {SITE_CONFIG.companyName}
          </h1>
          <p className="text-base leading-relaxed text-[#52493d]">
            Whether you need help selecting the right A2 ghee variant for your
            family, verifying a jar batch code, or onboarding as a regional
            stockist, our team is ready to assist.
          </p>

          <ul className="space-y-4 rounded-2xl border border-[#dfd2b9] bg-white p-6 text-sm text-[#3c3429]">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#101914]">Headquarters & Registered Address</p>
                <p>{SITE_CONFIG.address.formatted}</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-[#9e6914]" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#101914]">Customer & Trade Concierge</p>
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`} className="hover:text-[#9e6914]">
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[#9e6914]" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#101914]">Email Support</p>
                <p>
                  Retail: {SITE_CONFIG.email} • Bulk: {SITE_CONFIG.wholesaleEmail}
                </p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-[#9e6914]" aria-hidden="true" />
              <div>
                <p className="font-bold text-[#101914]">Hours</p>
                <p>Mon – Sat, 9:00 AM to 7:00 PM IST</p>
              </div>
            </li>
            <li className="flex items-center gap-3 border-t border-[#efe5d2] pt-3 text-xs font-semibold text-[#2e6b43]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>FSSAI Central License: {SITE_CONFIG.fssaiLicense}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, HeartHandshake, Leaf, Award, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Our Heritage & Gaushala Ethics | ${SITE_CONFIG.companyName}`,
  description:
    "Learn the story of Shreejiva Enterprises in Bulandshahr, Uttar Pradesh—partnering with ethical Indian Gaushalas to preserve indigenous Gir cows and Murrah dairy heritage through small-batch Bilona ghee.",
  path: "/about",
  keywords: [
    "About Shreejiva Enterprises",
    "ethical Gir cow gaushala India",
    "pure ghee manufacturer Bulandshahr Uttar Pradesh",
  ],
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Our Heritage", path: "/about" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
            The Shreejiva Philosophy
          </p>
          <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl leading-tight">
            Restoring Uncompromised Purity to{" "}
            <span className="italic text-[#9e6914]">Indian Kitchens</span>
          </h1>
          <p className="text-base leading-relaxed text-[#52493d]">
            Based in Bairal Post Amargarh, Dist. Bulandshahr (Uttar Pradesh), <strong>{SITE_CONFIG.companyName}</strong> was
            born from a simple frustration: finding genuinely pure,
            unadulterated desi ghee had become nearly impossible even in India’s
            dairy heartland.
          </p>
          <p className="text-base leading-relaxed text-[#52493d]">
            Rather than buying commodity butterfat from industrial brokers, we
            built direct, long-term partnerships with small-herd Gaushalas and
            pastoral farming families rearing indigenous Gir cows and Murrah buffaloes—ensuring calves are always fed first and herds roam on
            natural fodder.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#dfd2b9] shadow-xl">
            <Image
              src="/images/gir-cow-heritage.svg"
              alt="Indigenous Gir cows grazing peacefully at sunrise for Shreejiva Enterprises"
              width={1200}
              height={675}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 4 Core Values */}
      <section className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 space-y-2.5">
          <HeartHandshake className="h-6 w-6 text-[#9e6914]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#101914]">
            Calf-First Milking
          </h2>
          <p className="text-sm text-[#5c5346]">
            Zero oxytocin injections, zero hormone boosters. Calves receive full
            nourishment before morning milking begins.
          </p>
        </div>
        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 space-y-2.5">
          <Leaf className="h-6 w-6 text-[#9e6914]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#101914]">
            Clean Seasonal Fodder
          </h2>
          <p className="text-sm text-[#5c5346]">
            Herds graze on sun-cured dry grasses, green bajra, jowar, and native
            medicinal herbs enriching natural Beta-Carotene.
          </p>
        </div>
        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 space-y-2.5">
          <ShieldCheck className="h-6 w-6 text-[#9e6914]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#101914]">
            Zero Plastic Heat
          </h2>
          <p className="text-sm text-[#5c5346]">
            From clay dahi pots to heavy food-grade glass bottling, warm ghee
            never touches cheap PET plastic.
          </p>
        </div>
        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 space-y-2.5">
          <Award className="h-6 w-6 text-[#9e6914]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#101914]">
            Verified Every Batch
          </h2>
          <p className="text-sm text-[#5c5346]">
            FSSAI License {SITE_CONFIG.fssaiLicense} with public NABL batch
            reports accessible to every household.
          </p>
        </div>
      </section>

      <div className="mt-14 text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full bg-[#101914] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-[#faf6ee] hover:bg-[#1e2f25]"
        >
          Shop Pure Shreejiva Ghee <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

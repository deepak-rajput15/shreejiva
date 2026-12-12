import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Sparkles,
  Flame,
  Droplets,
  Award,
  ArrowRight,
  Building2,
  FlaskConical,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import {
  PRODUCTS,
  BATCH_REPORTS,
  HOMEPAGE_FAQS,
  SITE_CONFIG,
} from "@/data/products";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { buildPageMetadata, getFaqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = buildPageMetadata({
  title: `${SITE_CONFIG.companyName} | Pure A2 Gir Cow Vedic Bilona Ghee India`,
  description:
    "Buy 100% pure, NABL lab-tested A2 Gir Cow Bilona Ghee and Shuddha Murrah Buffalo Bilona Ghee directly from Shreejiva Enterprises. 30L milk to 1L golden danedar ghee.",
  path: "/",
  keywords: [
    "buy pure A2 Gir cow ghee online",
    "Shreejiva Enterprises ghee",
    "Vedic bilona ghee manufacturer India",
    "NABL tested desi cow ghee",
    "danedar bilona ghee",
  ],
});

const BILONA_STAGES = [
  {
    step: "01",
    title: "Free-Grazing A2 Milk",
    detail:
      "Dawn milking from ethical, pasture-fed indigenous Gir cows producing pure A2/A2 beta-casein milk.",
  },
  {
    step: "02",
    title: "Earthen Pot Curd Setting",
    detail:
      "Whole milk is simmered gently and cultured overnight in porous clay matkas with heirloom live dahi starter.",
  },
  {
    step: "03",
    title: "Wooden Mathani Churning",
    detail:
      "At Brahma Muhurta, whole curd is churned bi-directionally with a carved wooden mathani to lift fresh makkhan.",
  },
  {
    step: "04",
    title: "Slow Flame Clarification",
    detail:
      "Cultured makkhan is simmered on low heat until milk solids caramelize, yielding aromatic golden danedar ghee.",
  },
  {
    step: "05",
    title: "NABL Testing & Glass Packing",
    detail:
      "Each batch is NABL-certified for RM value & purity, then sealed in recyclable food-grade glass apothecary jars.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={getFaqJsonLd(HOMEPAGE_FAQS)} />

      {/* 1. LUXURY HERO SECTION */}
      <section className="relative overflow-hidden bg-[#101914] text-[#faf6ee]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(217,161,59,0.22),transparent_55%)]"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c68b28]/45 bg-[#18251d] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#e8ba5a]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Shreejiva Enterprises • Est. Heritage Craft
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#faf6ee] sm:text-5xl lg:text-6xl">
              Sacred Vedic Bilona{" "}
              <span className="italic text-[#e8ba5a]">A2 Cow Ghee</span>,
              Churned to Liquid Gold.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#d7cdb7] sm:text-lg">
              Crafted in small batches from <strong>30 litres of whole A2 milk</strong>{" "}
              per litre of golden <em>danedar</em> ghee. Cultured in earthen pots,
              hand-churned with a wooden mathani, and backed by{" "}
              <strong>NABL-accredited batch lab certificates</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#c68b28] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#101914] shadow-lg transition hover:bg-[#dfa43d]"
              >
                Explore Ghee Collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lab-reports"
                className="inline-flex items-center gap-2 rounded-full border border-[#e8ba5a]/45 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#faf6ee] transition hover:border-[#e8ba5a] hover:bg-[#18251d]"
              >
                <FlaskConical className="h-4 w-4 text-[#e8ba5a]" aria-hidden="true" />
                Inspect Lab Reports
              </Link>
            </div>

            {/* Trust Stats Strip */}
            <dl className="grid grid-cols-2 gap-4 border-t border-[#e8ba5a]/20 pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#b7ad99]">
                  Milk Ratio
                </dt>
                <dd className="font-display text-2xl font-bold text-[#e8ba5a]">
                  30L : 1L
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#b7ad99]">
                  Avg RM Value
                </dt>
                <dd className="font-display text-2xl font-bold text-[#e8ba5a]">
                  31.4+
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#b7ad99]">
                  Smoke Point
                </dt>
                <dd className="font-display text-2xl font-bold text-[#e8ba5a]">
                  252°C
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#b7ad99]">
                  Patron Rating
                </dt>
                <dd className="font-display text-2xl font-bold text-[#e8ba5a]">
                  4.9 / 5
                </dd>
              </div>
            </dl>
          </div>

          {/* Hero Artwork Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#c68b28]/35 bg-[#152119] shadow-2xl">
              <Image
                src="/images/hero-ghee-jar.svg"
                alt="Shreejiva Enterprises Pure A2 Gir Cow Vedic Bilona Ghee in crystal glass jar with hammered brass spoon"
                width={960}
                height={760}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e8ba5a]/30 bg-[#101914]/85 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#e8ba5a]">
                    Latest Batch #SJ-GIR-2612A
                  </p>
                  <p className="text-xs text-[#e7decb]">
                    Freshly Churned • Zero Preservatives • Glass Jar Sealed
                  </p>
                </div>
                <Link
                  href="/products/a2-gir-cow-bilona-ghee"
                  className="rounded-full bg-[#e8ba5a] px-4 py-1.5 text-xs font-bold text-[#101914] transition hover:bg-[#f4cb74]"
                >
                  Shop Flagship →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PURITY PILLARS BAR */}
      <section className="border-b border-[#dfd2b9] bg-[#f3ead8]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#101914]">
                100% Whole Curd Bilona
              </h2>
              <p className="text-xs leading-relaxed text-[#5c5346]">
                Never cream-separator butter. Churned solely from cultured whole dahi.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <FlaskConical className="h-6 w-6 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#101914]">
                NABL Batch Certified
              </h2>
              <p className="text-xs leading-relaxed text-[#5c5346]">
                Every jar traces to an independent RM value, butyric acid & purity report.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Flame className="h-6 w-6 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#101914]">
                High 252°C Smoke Point
              </h2>
              <p className="text-xs leading-relaxed text-[#5c5346]">
                Ideal for authentic Indian tadka, frying, and Ayurvedic daily rituals.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Droplets className="h-6 w-6 shrink-0 text-[#9e6914] mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#101914]">
                Zero Plastic Contact
              </h2>
              <p className="text-xs leading-relaxed text-[#5c5346]">
                Packed warm in thick UV-safe glass jars preserving natural danedar aroma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE GHEE COLLECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
              Shreejiva Apothecary Collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#101914] sm:text-5xl">
              Pure Desi Ghee Crafted for{" "}
              <span className="italic text-[#9e6914]">Every Kitchen & Ritual</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5c5346] sm:text-base">
              Choose between our two signature small-batch Bilona classics:
              single-breed A2 Gir Cow Ghee or rich pearl-white Murrah Buffalo Ghee.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#101914] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#101914] transition hover:bg-[#101914] hover:text-[#faf6ee]"
          >
            View Both Variants
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* 4. THE 5-STEP VEDIC BILONA PROCESS */}
      <section className="bg-[#101914] py-16 text-[#faf6ee] lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#c68b28]/35 shadow-2xl">
              <Image
                src="/images/bilona-process.svg"
                alt="Wooden mathani churning whole cultured curd inside terracotta matka pot at Shreejiva Enterprises"
                width={960}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e8ba5a]">
                Charaka Samhita Tradition
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
                Why 30 Litres of A2 Milk Yield Just{" "}
                <span className="italic text-[#e8ba5a]">One Litre</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc4af] sm:text-base">
                Industrial brands skim raw cream with high-speed centrifuges.
                Shreejiva Enterprises honors the slow, nutrient-preserving
                5-stage Vedic Bilona craft.
              </p>
            </div>

            <ol className="space-y-4">
              {BILONA_STAGES.map((stage) => (
                <li
                  key={stage.step}
                  className="flex items-start gap-4 rounded-2xl border border-[#c68b28]/25 bg-[#18251d]/75 p-4"
                >
                  <span className="font-display text-2xl font-bold text-[#e8ba5a] leading-none pt-0.5">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#faf6ee]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#cfc4af] sm:text-sm">
                      {stage.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              href="/process/vedic-bilona"
              className="inline-flex items-center gap-2 rounded-full bg-[#e8ba5a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#101914] transition hover:bg-[#f4cb74]"
            >
              Read Complete Bilona Comparison
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. LAB TRANSPARENCY & DANEDAR TEXTURE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
              Radical Transparency
            </p>
            <h2 className="font-display text-3xl font-bold text-[#101914] sm:text-5xl">
              Every Batch Verified by{" "}
              <span className="italic text-[#9e6914]">NABL Accredited Labs</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#5c5346] sm:text-base">
              With rampant palm-oil and vanaspati adulteration in the market,
              purity must be measurable. Every Shreejiva batch passes strict
              chemical fingerprinting before sealing.
            </p>

            <div className="overflow-hidden rounded-2xl border border-[#dfd2b9] bg-white shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#f3ead8] text-[#101914]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Batch Code</th>
                    <th className="px-4 py-3 font-bold">RM Value</th>
                    <th className="px-4 py-3 font-bold">Butyric Acid</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efe5d2]">
                  {BATCH_REPORTS.map((report) => (
                    <tr key={report.batchCode}>
                      <td className="px-4 py-3 font-semibold text-[#101914]">
                        {report.batchCode}
                      </td>
                      <td className="px-4 py-3 text-[#4a4134]">{report.rmValue}</td>
                      <td className="px-4 py-3 text-[#4a4134]">{report.butyricAcid}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#1f5c36]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Verified
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Link
              href="/lab-reports"
              className="inline-flex items-center gap-2 rounded-full bg-[#101914] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#faf6ee] transition hover:bg-[#1e2f25]"
            >
              Inspect All Batch Certificates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#dfd2b9] bg-[#f3ead8] shadow-xl">
              <Image
                src="/images/ghee-texture.svg"
                alt="Pure golden danedar granular texture of Shreejiva A2 Bilona Ghee in hammered brass katori"
                width={800}
                height={800}
                className="h-auto w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur-md border border-[#e0d3b8]">
                <p className="font-display text-lg font-bold text-[#101914]">
                  Signature Natural Danedar Crystallization
                </p>
                <p className="mt-1 text-xs text-[#5c5346]">
                  Slow ambient cooling produces rich golden crystals without
                  artificial homogenizers—a hallmark of genuine Bilona ghee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BULK, HORECA, TEMPLE & CORPORATE GIFTING */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#101914] text-[#faf6ee] shadow-2xl">
          <Image
            src="/images/gir-cow-heritage.svg"
            alt="Free-grazing indigenous Gir cow herd in golden morning pasture for Shreejiva Enterprises"
            fill
            className="object-cover opacity-35"
          />
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e8ba5a]/45 bg-[#101914]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#e8ba5a]">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Shreejiva B2B & Institutional Supply
              </div>
              <h2 className="font-display text-3xl font-bold sm:text-5xl">
                Bulk Ghee Supply for{" "}
                <span className="italic text-[#e8ba5a]">
                  Hotels, Temples & Festive Gifting
                </span>
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#e5dcc9] sm:text-base">
                Partner directly with Shreejiva Enterprises for 5L / 15kg
                commercial tins, temple prasad purity contracts, Ayurvedic
                pharmacy base ghrita, and bespoke Diwali & wedding glass-jar
                hampers with GST invoicing.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/bulk-orders"
                className="inline-flex items-center gap-2 rounded-full bg-[#e8ba5a] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#101914] shadow-lg transition hover:bg-[#f4cb74]"
              >
                Request Wholesale Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VEDIC JOURNAL (SEO EDITORIAL HUB) */}
      <section className="border-t border-[#dfd2b9] bg-[#f3ead8]/65 py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
                Vedic Journal & Purity Guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#101914] sm:text-5xl">
                Ayurvedic Wisdom &{" "}
                <span className="italic text-[#9e6914]">Dairy Science</span>
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101914] hover:text-[#9e6914]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Read All Guides →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {JOURNAL_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#dfd2b9] bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/journal/${article.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#18251d]"
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#9e6914]">
                    <span>{article.category}</span>
                    <span>•</span>
                    <span className="text-[#6e6252]">{article.readTime}</span>
                  </div>
                  <Link href={`/journal/${article.slug}`} className="mt-2 block">
                    <h3 className="font-display text-2xl font-bold text-[#101914] leading-snug hover:text-[#9e6914]">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2.5 line-clamp-3 text-sm text-[#5c5346] leading-relaxed">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/journal/${article.slug}`}
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101914] hover:text-[#9e6914]"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION (RICH SNIPPET SEO) */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="text-center mb-10">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            Buyer Clarity & Trust
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#101914] sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion faqs={HOMEPAGE_FAQS} />
      </section>
    </>
  );
}

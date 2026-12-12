import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Vedic Ghee Journal & Ayurvedic Guides | ${SITE_CONFIG.companyName}`,
  description:
    "Explore research-backed guides on A2 Bilona Ghee vs regular cream ghee, reading NABL ghee lab reports, smoke point science, and Ayurvedic daily rituals.",
  path: "/journal",
  keywords: [
    "A2 cow ghee blog",
    "Bilona ghee benefits Ayurveda",
    "how to test ghee purity",
    "Shreejiva Vedic Journal",
  ],
});

export default function JournalIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Vedic Journal", path: "/journal" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl space-y-3 mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
          Knowledge & Purity Education
        </p>
        <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl">
          The Shreejiva Vedic Journal
        </h1>
        <p className="text-base leading-relaxed text-[#5c5346]">
          Deep dives into traditional wooden mathani churning, food chemistry,
          NABL lab standards, and Ayurvedic living—written by our dairy
          scientists and Ayurvedic advisors.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {JOURNAL_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#dfd2b9] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Link
              href={`/journal/${article.slug}`}
              className="relative aspect-[16/9] w-full overflow-hidden bg-[#18251d]"
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                className="object-cover"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#9e6914]">
                <span>{article.category}</span>
                <span>•</span>
                <span className="text-[#6e6252]">{article.readTime}</span>
                <span>•</span>
                <span className="text-[#6e6252]">{article.publishedAt}</span>
              </div>
              <Link href={`/journal/${article.slug}`} className="mt-2.5 block">
                <h2 className="font-display text-2xl font-bold text-[#101914] hover:text-[#9e6914] sm:text-3xl leading-snug">
                  {article.title}
                </h2>
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-[#52493d]">
                {article.excerpt}
              </p>
              <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#efe5d2] mt-5">
                <span className="text-xs font-medium text-[#6e6252]">
                  By {article.author}
                </span>
                <Link
                  href={`/journal/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101914] hover:text-[#9e6914]"
                >
                  Read Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

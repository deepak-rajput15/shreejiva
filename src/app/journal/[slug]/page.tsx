import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";
import {
  buildPageMetadata,
  getArticleJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Requested journal article could not be found.",
      path: `/journal/${slug}`,
    });
  }

  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/journal/${article.slug}`,
    keywords: article.keywords,
    type: "article",
  });
}

export default async function JournalArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Vedic Journal", path: "/journal" },
    { name: article.title, path: `/journal/${article.slug}` },
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd
        data={[getArticleJsonLd(article), getBreadcrumbJsonLd(breadcrumbs)]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#9e6914]">
          <span className="rounded-full bg-[#f3ead8] px-3 py-1">
            {article.category}
          </span>
          <span>{article.readTime}</span>
          <span>•</span>
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
        </div>

        <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl leading-tight">
          {article.title}
        </h1>

        <p className="text-lg leading-relaxed text-[#52493d]">
          {article.excerpt}
        </p>

        <div className="border-y border-[#dfd2b9] py-3 text-xs text-[#5c5346]">
          Written by <strong className="text-[#101914]">{article.author}</strong>{" "}
          — {article.authorRole}
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-3xl border border-[#dfd2b9] bg-[#18251d]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          width={960}
          height={600}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="mt-10 space-y-10">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-display text-3xl font-bold text-[#101914]">
              {section.heading}
            </h2>
            {section.paragraphs.map((para) => (
              <p
                key={para}
                className="text-base leading-relaxed text-[#3c3429]"
              >
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-2.5 rounded-2xl border border-[#dfd2b9] bg-white p-6 text-sm text-[#3c3429]">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c68b28]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Conversion Banner */}
      <aside className="mt-14 rounded-3xl bg-[#101914] p-8 text-[#faf6ee] flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e8ba5a]">
            Experience Pure Bilona Craft
          </p>
          <p className="font-display text-2xl font-bold">
            Taste Shreejiva A2 Gir Cow Vedic Bilona Ghee
          </p>
        </div>
        <Link
          href="/products/a2-gir-cow-bilona-ghee"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e8ba5a] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#101914] hover:bg-[#f4cb74]"
        >
          Shop Flagship Jar <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </aside>
    </article>
  );
}

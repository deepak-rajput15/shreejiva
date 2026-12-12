import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, CheckCircle2, FlaskConical, Flame, ArrowRight } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getProductJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "Requested ghee product could not be found.",
      path: `/products/${slug}`,
    });
  }

  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    keywords: product.keywords,
  });
}

export default async function ProductDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Ghee Collection", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ];

  const related = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={[getProductJsonLd(product), getBreadcrumbJsonLd(breadcrumbs)]}
      />
      <Breadcrumbs items={breadcrumbs} />

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Image Frame */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 overflow-hidden rounded-3xl border border-[#dfd2b9] bg-[#f3ead8] shadow-lg">
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={800}
              height={640}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Details & Buy Box */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#101914] px-3 py-1 font-semibold uppercase tracking-wider text-[#e8ba5a]">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#1e1b16]">
              <Star className="h-4 w-4 fill-[#d99b26] text-[#d99b26]" aria-hidden="true" />
              {product.rating.toFixed(1)} ({product.reviewCount} verified reviews)
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl leading-tight">
            {product.name}
          </h1>

          <p className="text-base leading-relaxed text-[#52493d]">
            {product.description}
          </p>

          <ProductDetailClient product={product} />
        </div>
      </div>

      {/* Scientific Lab Metrics & Benefits */}
      <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#101914]">
            <FlaskConical className="h-5 w-5 text-[#9e6914]" aria-hidden="true" />
            NABL Lab Benchmarks
          </h2>
          <dl className="mt-4 space-y-3">
            {product.labMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between border-b border-[#efe5d2] pb-2.5 text-sm"
              >
                <div>
                  <dt className="font-semibold text-[#1e1b16]">{metric.label}</dt>
                  <dd className="text-xs text-[#6e6252]">{metric.benchmark}</dd>
                </div>
                <dd className="font-bold text-[#9e6914]">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#101914]">
            <CheckCircle2 className="h-5 w-5 text-[#2e6b43]" aria-hidden="true" />
            Ayurvedic & Nutritional Profile
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#52493d]">
            {product.ayurvedicBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c68b28]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#dfd2b9] bg-white p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-[#101914]">
            <Flame className="h-5 w-5 text-[#9e6914]" aria-hidden="true" />
            Culinary & Daily Rituals
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#52493d]">
            {product.culinaryUses.map((use) => (
              <li key={use} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101914]" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/bulk-orders"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9e6914] hover:underline"
          >
            Need 15kg / HoReCa bulk pricing? <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Related Ghee Variants */}
      <section className="mt-20">
        <h2 className="font-display text-3xl font-bold text-[#101914]">
          Also from Shreejiva Enterprises
        </h2>
        <div className="mt-7 grid max-w-xl grid-cols-1 gap-7">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

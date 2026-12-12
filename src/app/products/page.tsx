import { PRODUCTS, SITE_CONFIG } from "@/data/products";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductCard } from "@/components/ProductCard";

export const metadata = buildPageMetadata({
  title: `Pure Bilona Ghee Collection | ${SITE_CONFIG.companyName}`,
  description:
    "Browse Shreejiva Enterprises' pure, NABL lab-tested A2 Gir Cow Bilona Ghee and Shuddha Murrah Buffalo Bilona Ghee.",
  path: "/products",
  keywords: [
    "buy A2 cow ghee online",
    "Shreejiva ghee collection",
    "pure buffalo bilona ghee",
    "A2 Gir cow bilona ghee",
  ],
});

export default function ProductsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Ghee Collection", path: "/products" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={getBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9e6914]">
          Shreejiva Enterprises Apothecary
        </p>
        <h1 className="font-display text-4xl font-bold text-[#101914] sm:text-5xl">
          Small-Batch Vedic Bilona Ghee Collection
        </h1>
        <p className="text-base leading-relaxed text-[#5c5346]">
          Every jar is hand-churned from whole cultured curd in porous earthen
          pots, slow-simmered for granular danedar richness, and NABL-verified
          before sealing in food-grade glass.
        </p>
      </header>

      <div className="mt-10 mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}

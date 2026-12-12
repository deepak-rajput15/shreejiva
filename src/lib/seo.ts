import type { Metadata } from "next";
import { SITE_CONFIG, type Product, type FAQItem } from "@/data/products";
import type { JournalArticle } from "@/data/journal";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/opengraph-image",
  type = "website",
}: BuildPageMetadataInput): Metadata {
  const url = `${SITE_CONFIG.siteUrl}${path}`;
  const resolvedTitle = title.includes(SITE_CONFIG.companyName)
    ? { absolute: title }
    : title;

  return {
    title: resolvedTitle,
    description,
    keywords: [
      "Shreejiva Enterprises",
      "Pure A2 Gir Cow Ghee",
      "Vedic Bilona Ghee",
      "Desi Cow Ghee India",
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.companyName,
      locale: "en_IN",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_CONFIG.companyName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.companyName,
    alternateName: "Shreejiva Vedic Dairy & Ghee",
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/shreejiva-emblem.svg`,
    description:
      "Shreejiva Enterprises crafts 100% pure, NABL lab-tested A2 Gir Cow Bilona Ghee and Shuddha Murrah Buffalo Bilona Ghee in small batches.",
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: `Dist. ${SITE_CONFIG.address.district}`,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "A2 Gir Cow Bilona Ghee",
      "Vedic Wooden Mathani Churning",
      "NABL Dairy Purity Testing",
      "Shuddha Murrah Buffalo Bilona Ghee",
    ],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.siteUrl}/#website`,
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.siteUrl,
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.siteUrl}/products?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getProductJsonLd(product: Product) {
  const lowPrice = Math.min(...product.variants.map((v) => v.price));
  const highPrice = Math.max(...product.variants.map((v) => v.price));

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seoDescription,
    image: `${SITE_CONFIG.siteUrl}${product.image}`,
    sku: product.variants[0]?.sku,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.companyName,
    },
    manufacturer: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
    category: product.category,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice,
      highPrice,
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
      url: `${SITE_CONFIG.siteUrl}/products/${product.slug}`,
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.companyName,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.toFixed(1),
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.siteUrl}${item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleJsonLd(article: JournalArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    image: `${SITE_CONFIG.siteUrl}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author,
      jobTitle: article.authorRole,
    },
    publisher: {
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.siteUrl}/journal/${article.slug}`,
    },
  };
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/products";
import { getOrganizationJsonLd, getWebsiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.companyName} | Pure A2 Gir Cow Vedic Bilona Ghee India`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "Shop 100% pure, NABL lab-tested A2 Gir Cow Bilona Ghee and Shuddha Murrah Buffalo Bilona Ghee by Shreejiva Enterprises. Churned from whole curd (30L milk to 1L ghee) in small batches.",
  keywords: [
    "Shreejiva Enterprises",
    "Pure A2 Gir Cow Bilona Ghee",
    "Vedic Bilona Desi Ghee",
    "NABL Lab Tested Cow Ghee",
    "Buy Pure Desi Ghee Online India",
    "Bulk A2 Ghee Supplier Uttar Pradesh",
  ],
  authors: [{ name: SITE_CONFIG.companyName }],
  creator: SITE_CONFIG.companyName,
  publisher: SITE_CONFIG.companyName,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} — Pure A2 Gir Cow Vedic Bilona Ghee`,
    description:
      "Sacred Vedic purity churned in small batches. Explore NABL lab-certified A2 Gir Cow Bilona Ghee, Murrah Buffalo Ghee & Bulk Supply.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.companyName} — Pure A2 Bilona Ghee`,
    description:
      "30 Litres A2 Milk → 1 Litre Golden Danedar Ghee. Lab-tested purity from Shreejiva Enterprises.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf6ee] text-[#1e1b16]">
        <JsonLd data={[getOrganizationJsonLd(), getWebsiteJsonLd()]} />
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

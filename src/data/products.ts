export interface ProductVariant {
  id: string;
  size: string;
  weightLabel: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  savingsBadge?: string;
}

export interface LabMetric {
  label: string;
  value: string;
  benchmark: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  origin: string;
  breed: string;
  method: string;
  milkRatio: string;
  smokePoint: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  description: string;
  ayurvedicBenefits: string[];
  culinaryUses: string[];
  labMetrics: LabMetric[];
  variants: ProductVariant[];
}

export const SITE_CONFIG = {
  companyName: "Shreejiva Enterprises",
  brandShort: "Shreejiva",
  tagline: "Sacred Vedic Purity, Churned in Small Batches",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shreejiva.com",
  email: "care@shreejivaenterprises.com",
  wholesaleEmail: "b2b@shreejivaenterprises.com",
  phone: "+91 75006 20349",
  whatsappNumber: "917500620349",
  address: {
    buildingNo: "24",
    street: "Building No. 24, Bairal Post Amargarh",
    city: "Bairal",
    district: "Bulandshahr",
    state: "Uttar Pradesh",
    country: "IN",
    formatted:
      "Building No. 24, Bairal Post Amargarh, Dist. Bulandshahr, Uttar Pradesh",
  },
  fssaiLicense: "12226027000841",
  freeShippingThreshold: 1499,
};

export const PRODUCTS: Product[] = [
  {
    slug: "a2-gir-cow-bilona-ghee",
    name: "A2 Gir Cow Vedic Bilona Ghee",
    shortName: "A2 Gir Cow Ghee",
    tagline: "Hand-churned from whole curd of free-grazing Saurashtra & Rajasthan Gir cows",
    category: "A2 Cow Ghee",
    origin: "Bulandshahr & Saurashtra Heritage Gaushalas",
    breed: "100% Purebred Indigenous Gir Cow (Bos indicus)",
    method: "Traditional Two-Way Wooden Mathani Bilona",
    milkRatio: "30 Litres A2 Milk → 1 Litre Ghee",
    smokePoint: "252°C (485°F)",
    rating: 4.9,
    reviewCount: 418,
    badge: "Bestseller",
    image: "/images/a2-gir-cow-ghee.svg",
    imageAlt: "Shreejiva Enterprises A2 Gir Cow Vedic Bilona Ghee in apothecary glass jar with brass lid and golden danedar texture",
    seoTitle: "Buy Pure A2 Gir Cow Bilona Ghee Online | Shreejiva Enterprises",
    seoDescription:
      "Shop lab-tested 100% pure A2 Gir Cow Bilona Ghee by Shreejiva Enterprises. Churned from whole curd using wooden mathani (30L milk to 1L ghee). Rich danedar texture, FSSAI & NABL verified.",
    keywords: [
      "A2 Gir Cow Ghee",
      "Vedic Bilona Ghee",
      "Pure Desi Cow Ghee India",
      "Shreejiva Enterprises Ghee",
      "Danedar A2 Ghee",
      "Lab Tested Bilona Ghee",
    ],
    description:
      "Crafted strictly according to Charaka Samhita principles, our flagship A2 Gir Cow Bilona Ghee begins with morning milk from grass-fed, free-grazing indigenous Gir cows. The whole milk is boiled in earthen vessels, cultured overnight with traditional curd starter, and churned bi-directionally at dawn using a wooden mathani. Slow-simmered over a gentle flame until every drop turns fragrant, golden, and richly granular (danedar).",
    ayurvedicBenefits: [
      "Naturally rich in A2 Beta-Casein protein profile, butyric acid, and fat-soluble Vitamins A, D, E, and K2.",
      "Supports Agni (digestive fire), gut-lining repair, and gentle daily detoxification without heavy cholesterol spikes.",
      "Zero hormones, zero antibiotics, zero cream-separator shortcuts, and zero palm-oil adulteration.",
      "High Conjugated Linoleic Acid (CLA) and Omega-3 to Omega-6 balance from sun-drenched green fodder.",
    ],
    culinaryUses: [
      "Drizzle warm over hot phulkas, khichdi, or steamed basmati rice",
      "High-heat tadka and tempering up to 252°C without breaking down into free radicals",
      "Morning Ayurvedic ritual: 1 tsp with lukewarm water or A2 turmeric milk",
      "Traditional festive mithai, halwa, and temple prasad preparation",
    ],
    labMetrics: [
      { label: "Reichert-Meissl (RM) Value", value: "31.4", benchmark: "FSSAI Min: 28.0" },
      { label: "Butyric Acid Content", value: "4.3%", benchmark: "Authentic Grass-Fed Range" },
      { label: "Moisture & Impurities", value: "0.14%", benchmark: "FSSAI Max: 0.5%" },
      { label: "Beta-Carotene & CLA", value: "Verified High", benchmark: "NABL Batch Tested" },
    ],
    variants: [
      {
        id: "gir-500ml",
        size: "500 ml",
        weightLabel: "Glass Apothecary Jar",
        price: 1450,
        compareAtPrice: 1650,
        sku: "SJ-GIR-500",
        savingsBadge: "Save 12%",
      },
      {
        id: "gir-1000ml",
        size: "1 Litre",
        weightLabel: "Family Glass Jar",
        price: 2750,
        compareAtPrice: 3200,
        sku: "SJ-GIR-1000",
        savingsBadge: "Most Popular",
      },
      {
        id: "gir-5000ml",
        size: "5 Litre",
        weightLabel: "Heritage Brass-Tin Pack",
        price: 12900,
        compareAtPrice: 15500,
        sku: "SJ-GIR-5000",
        savingsBadge: "Best Value",
      },
    ],
  },
  {
    slug: "shuddha-murrah-buffalo-ghee",
    name: "Shuddha Murrah Buffalo Bilona Ghee",
    shortName: "Murrah Buffalo Ghee",
    tagline: "Rich snow-ivory danedar ghee crafted for strength, stamina & classic Indian sweets",
    category: "Buffalo Bilona Ghee",
    origin: "Rohtak & Western UP Dairy Cooperatives",
    breed: "Purebred Murrah Buffalo",
    method: "Whole-Curd Bilona Churning",
    milkRatio: "18 Litres Whole Milk → 1 Litre Ghee",
    smokePoint: "252°C (485°F)",
    rating: 4.9,
    reviewCount: 312,
    badge: "Chef & Halwai Choice",
    image: "/images/murrah-buffalo-ghee.svg",
    imageAlt: "Shreejiva Enterprises Shuddha Murrah Buffalo Bilona Ghee with rich pearl-white danedar crystals",
    seoTitle: "Pure Murrah Buffalo Bilona Ghee Online | Shreejiva Enterprises",
    seoDescription:
      "Buy authentic pearl-white danedar Murrah Buffalo Bilona Ghee from Shreejiva Enterprises. Ideal for Indian mithai, muscle nourishment, and high-heat cooking.",
    keywords: [
      "Pure Buffalo Ghee",
      "Murrah Buffalo Bilona Ghee",
      "White Desi Ghee",
      "Danedar Buffalo Ghee India",
      "Shreejiva Buffalo Ghee",
    ],
    description:
      "Prized by traditional sweetmakers, athletes, and wrestlers alike, our Shuddha Murrah Buffalo Bilona Ghee boasts unmistakable pearl-ivory coarse granules and deep caramelized richness. Unlike commercial white-fat blends, we churn cultured whole Murrah curd in small batches so every spoonful delivers pure density, aroma, and clean nourishment.",
    ayurvedicBenefits: [
      "High natural caloric density and healthy saturated fats supporting muscle recovery and stamina.",
      "Rich in Vitamin E, phosphorus, and magnesium for bone and tissue nourishment.",
      "Slow-simmered to eliminate milk solids cleanly for long shelf life without refrigeration.",
    ],
    culinaryUses: [
      "Signature richness for Besan Ladoo, Moong Dal Halwa, Jalebi, and Ghevar",
      "Deep-frying pooris and festive snacks with crisp, non-greasy finish",
      "Post-workout strength diets and traditional winter Gond Ladoo",
    ],
    labMetrics: [
      { label: "Reichert-Meissl (RM) Value", value: "32.1", benchmark: "FSSAI Min: 28.0" },
      { label: "Butyro-Refractometer (40°C)", value: "41.8", benchmark: "Authentic Range: 40-43.5" },
      { label: "Milk Fat Purity", value: "99.85%", benchmark: "AGMARK Grade Special" },
      { label: "Moisture Content", value: "0.12%", benchmark: "Long Shelf Stability" },
    ],
    variants: [
      {
        id: "buf-500ml",
        size: "500 ml",
        weightLabel: "Glass Apothecary Jar",
        price: 980,
        compareAtPrice: 1150,
        sku: "SJ-BUF-500",
      },
      {
        id: "buf-1000ml",
        size: "1 Litre",
        weightLabel: "Family Glass Jar",
        price: 1850,
        compareAtPrice: 2150,
        sku: "SJ-BUF-1000",
        savingsBadge: "Save 14%",
      },
      {
        id: "buf-5000ml",
        size: "5 Litre",
        weightLabel: "HoReCa & Family Pack",
        price: 8750,
        compareAtPrice: 10500,
        sku: "SJ-BUF-5000",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export interface BatchReport {
  batchCode: string;
  productName: string;
  mfgDate: string;
  labName: string;
  rmValue: string;
  polenskeValue: string;
  butyricAcid: string;
  moisture: string;
  a2Verified: string;
  status: "Passed — Grade Special";
}

export const BATCH_REPORTS: BatchReport[] = [
  {
    batchCode: "SJ-GIR-2612A",
    productName: "A2 Gir Cow Vedic Bilona Ghee",
    mfgDate: "04 Dec 2026",
    labName: "Oasis NABL Accredited Food Lab, Jaipur",
    rmValue: "31.4 (Min 28.0)",
    polenskeValue: "1.5 (1.0 - 2.0)",
    butyricAcid: "4.32%",
    moisture: "0.14%",
    a2Verified: "100% A2/A2 Beta-Casein Herd",
    status: "Passed — Grade Special",
  },
  {
    batchCode: "SJ-BUF-2612B",
    productName: "Shuddha Murrah Buffalo Bilona Ghee",
    mfgDate: "02 Dec 2026",
    labName: "Oasis NABL Accredited Food Lab, Jaipur",
    rmValue: "32.1 (Min 28.0)",
    polenskeValue: "1.4 (1.0 - 2.0)",
    butyricAcid: "4.45%",
    moisture: "0.12%",
    a2Verified: "99.85% Pure Milk Fat",
    status: "Passed — Grade Special",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: "What makes Shreejiva Enterprises' Bilona Ghee different from regular store-bought ghee?",
    answer:
      "Commercial ghee is typically made by separating cream (malai) directly from raw milk using high-speed centrifuges. Shreejiva Enterprises follows the classical Vedic Bilona method: we ferment whole A2 milk into probiotic curd in earthen vessels, churn that whole curd bi-directionally with a wooden mathani to extract cultured makkhan, and slow-simmer it in small batches. It takes roughly 30 litres of A2 Gir cow milk to craft just 1 litre of our ghee.",
  },
  {
    question: "How can I verify the purity of my Shreejiva Ghee jar?",
    answer:
      "Every single batch produced by Shreejiva Enterprises carries a unique Batch Code stamped on the glass jar and undergoes third-party NABL-accredited laboratory testing for Reichert-Meissl (RM) value, Polenske value, Butyric Acid percentage, and zero vegetable/palm oil adulteration. You can inspect our latest batch reports directly on our Lab Reports page.",
  },
  {
    question: "Why does Shreejiva Ghee have a granular (danedar) texture and melt differently with seasons?",
    answer:
      "Authentic slow-simmered ghee cools naturally without industrial homogenizers or chemical emulsifiers, allowing different fatty acid fractions to crystallize into rich golden granules (danedar). In warm weather it may arrive partially golden-liquid, and in cooler months it sets into coarse velvety crystals—both are natural hallmarks of unrefined purity.",
  },
  {
    question: "Do you supply bulk, HoReCa, temple prasad, or corporate gifting orders?",
    answer:
      "Yes! Shreejiva Enterprises supplies custom 5 kg, 15 kg tins, and bespoke festive glass-jar hampers for luxury hotels, Ayurvedic clinics, sweet houses, temples, and corporate gifting across India and export markets. Visit our Bulk & B2B Orders page for wholesale GST pricing.",
  },
  {
    question: "How should I store glass-jar Bilona ghee and what is its shelf life?",
    answer:
      "Store your glass jar in a cool, dry pantry away from direct sunlight and always use a dry spoon. Because slow simmering removes moisture down to ~0.14%, Shreejiva Bilona Ghee stays fresh for 12 months at ambient room temperature without refrigeration.",
  },
];

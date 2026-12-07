import type { Metadata } from "next";

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://inchitape.in";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");
export const SITE_NAME = "Inchi Tape";
export const SITE_TAGLINE =
  "Universal Clothing Size Profile & Brand Size Converter for India";
export const SITE_DESCRIPTION =
  "Measure once, shop every brand with confidence. Inchi Tape translates your exact body measurements (inches & cm) into verified clothing sizes across 28 Indian & global brands including Zara, H&M, Nike, Uniqlo, Snitch, Bewakoof, Fabindia, Manyavar, Allen Solly & Biba.";

export const DEFAULT_KEYWORDS = [
  "Inchi Tape",
  "clothing size converter India",
  "universal size chart India",
  "body measurement size calculator",
  "Zara size chart India",
  "H&M size chart India",
  "Snitch size chart",
  "Bewakoof size chart",
  "Fabindia kurta size guide",
  "Manyavar kurta size chart",
  "Biba size chart",
  "US UK EU to Indian clothing size converter",
  "shirt chest size chart inches cm",
  "jeans waist size converter",
  "apparel fit predictor",
  "D2C fashion size widget",
];

export function getCanonicalUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonical = getCanonicalUrl(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    keywords: Array.from(new Set([...DEFAULT_KEYWORDS, ...keywords])),
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["en_US", "en_GB"],
      url: canonical,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/twitter-image`],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: SITE_DESCRIPTION,
    areaServed: ["IN", "US", "GB", "EU", "JP"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@inchitape.in",
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["InchiTape", "Inchi Tape Size Decoder"],
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/checker?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildWebAppSchema(path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: getCanonicalUrl(path),
    applicationCategory: "ShoppingApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript. Runs locally in browser.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    description: SITE_DESCRIPTION,
    featureList: [
      "Body measurement to brand size translation across 28 Indian and global brands",
      "Inches and Centimeters toggle",
      "Slim, Regular, and Relaxed fit ease calculation",
      "Western wear (T-shirts, Shirts, Jeans) and Indian Ethnic Kurtas",
      "100% browser-only local storage with zero login",
    ],
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<[string, string]>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function buildHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to find your exact clothing size across every fashion brand with Inchi Tape",
    description:
      "Measure your chest, waist, and shoulders once and decode your verified clothing size across 28 Indian and global brands.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Measure once (or estimate)",
        text: "Enter your chest, waist, shoulders, and height in inches or centimeters—or use the Quick Estimator with height, weight, and build.",
        url: getCanonicalUrl("/profile"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Map brand garment blocks",
        text: "Inchi Tape compares your body measurements against slim EU blocks, boxy Indian D2C cuts, US/UK standards, and non-stretch ethnic kurtas.",
        url: getCanonicalUrl("/checker"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Buy one size with confidence",
        text: "Check your recommended size, zone-by-zone fit breakdown (chest, shoulder, waist), and confidence score before checkout.",
        url: getCanonicalUrl("/size-chart"),
      },
    ],
  };
}

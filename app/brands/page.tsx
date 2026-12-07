import type { Metadata } from "next";
import BrandsClient from "@/components/BrandsClient";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "For Fashion Brands & D2C — Reduce Apparel Size Returns & Embed Widget",
  description:
    "Cut size-related COD returns and bracket-buying on your Indian D2C, Shopify, or headless fashion storefront. Calculate your INR return-savings ROI and embed Inchi Tape's zero-PII static widget.",
  path: "/brands",
  keywords: [
    "Shopify size guide widget India",
    "reduce fashion COD returns India",
    "D2C apparel size recommendation widget",
    "ecommerce fit predictor widget",
    "apparel return ROI calculator",
  ],
});

export default function BrandsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For Fashion Brands", path: "/brands" },
        ])}
      />
      <BrandsClient />
    </>
  );
}

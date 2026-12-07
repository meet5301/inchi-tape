import { Suspense } from "react";
import type { Metadata } from "next";
import CheckerClient from "@/components/CheckerClient";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildWebAppSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "World Size Decoder — Compare Clothing Sizes Across 28 Brands",
  description:
    "Compare your chest, waist, and shoulder measurements against 28 Indian & global clothing brands (Zara, H&M, Nike, Adidas, Uniqlo, Snitch, Bewakoof, Fabindia, Manyavar, Biba & more) plus an IN/US/UK/EU/JP size conversion matrix.",
  path: "/checker",
  keywords: [
    "clothing size decoder",
    "compare clothing sizes across brands",
    "US UK EU JP to India size converter",
    "Zara vs H&M size converter",
    "Indian kurta size comparison",
  ],
});

export default function CheckerPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "World Size Decoder", path: "/checker" },
          ]),
          buildWebAppSchema("/checker"),
        ]}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-paper px-5 py-16 text-center text-sm text-neutral-500">
            Loading World Size Decoder...
          </div>
        }
      >
        <CheckerClient />
      </Suspense>
    </>
  );
}

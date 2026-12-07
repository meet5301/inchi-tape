import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { BRANDS, CATEGORY_LABELS, REGIONS } from "@/lib/sizing";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  getCanonicalUrl,
} from "@/lib/seo";
import { ArrowUpRight, Globe2, Ruler } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "All 28 Brand Size Charts (Inches & CM) — India, US, UK, EU & Japan",
  description:
    "Browse verified clothing size charts in inches and centimeters for 28 Indian & global brands: Zara, H&M, Nike, Adidas, Uniqlo, Snitch, Bewakoof, Fabindia, Manyavar, Allen Solly, Raymond, Biba & more.",
  path: "/size-chart",
  keywords: [
    "brand size charts India",
    "clothing size chart inches and cm",
    "Zara H&M Uniqlo Snitch Bewakoof size charts",
    "Indian kurta size chart",
  ],
});

export default function SizeChartDirectoryPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Inchi Tape 28 Fashion Brand Size Charts",
    url: getCanonicalUrl("/size-chart"),
    description:
      "Verified garment size charts in inches and centimeters across 28 Indian and international fashion brands.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: BRANDS.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${b.name} Size Chart`,
        url: getCanonicalUrl(`/size-chart/${b.slug}`),
      })),
    },
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brand Size Charts", path: "/size-chart" },
          ]),
          collectionSchema,
        ]}
      />
      <Nav />

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
              VERIFIED GARMENT SPEC DIRECTORY ({BRANDS.length} BRANDS)
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
              Brand Size Charts in Inches &amp; CM.
            </h1>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Explore exact chest, shoulder, waist, hip, and inseam garment measurements across
              28 Indian, European, US, UK, and Japanese fashion brands—or compare them all against
              your body measurements in the{" "}
              <Link href="/checker" className="font-bold text-ink underline">
                World Size Decoder
              </Link>
              .
            </p>
          </div>

          <Link
            href="/profile"
            className="inline-flex items-center gap-2 rounded-full bg-tape px-5 py-3 text-xs font-extrabold text-ink shadow-sm transition hover:brightness-95"
          >
            <Ruler size={15} /> Match With My Measurements <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 space-y-12">
          {REGIONS.map((region) => {
            const regionBrands = BRANDS.filter((b) => b.region === region);
            return (
              <section key={region} aria-labelledby={`region-${region}`}>
                <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                  <h2
                    id={`region-${region}`}
                    className="flex items-center gap-2 text-xl font-extrabold md:text-2xl"
                  >
                    <Globe2 size={18} className="text-neutral-500" />
                    {region} Brands ({regionBrands.length})
                  </h2>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {regionBrands.map((brand) => (
                    <Link
                      key={brand.slug}
                      href={`/size-chart/${brand.slug}`}
                      className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:border-ink hover:shadow-card"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-lg font-extrabold group-hover:underline">
                              {brand.name} Size Chart
                            </h3>
                            <p className="mt-0.5 text-xs font-medium text-neutral-500">
                              {brand.country} · {brand.origin}
                            </p>
                          </div>
                          <ArrowUpRight
                            size={18}
                            className="shrink-0 text-neutral-400 transition group-hover:text-ink"
                          />
                        </div>
                        <p className="mt-3 text-xs leading-5 text-neutral-600">
                          {brand.cutStyle}. {brand.fabricNote}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-neutral-100 pt-3">
                        {brand.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold text-neutral-700"
                          >
                            {CATEGORY_LABELS[cat]}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  BRANDS,
  CATEGORY_LABELS,
  GarmentCategory,
  inToCm,
} from "@/lib/sizing";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { ArrowLeft, ArrowUpRight, Info, Ruler, Sparkles } from "lucide-react";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BRANDS.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = BRANDS.find((b) => b.slug === slug);

  if (!brand) {
    return buildPageMetadata({
      title: "Brand Size Chart Not Found",
      description: "Browse verified clothing size charts on Inchi Tape.",
      path: "/size-chart",
      noIndex: true,
    });
  }

  const categoryNames = brand.categories
    .map((c) => CATEGORY_LABELS[c])
    .join(", ");

  return buildPageMetadata({
    title: `${brand.name} Size Chart India (Inches & CM) — Fit Guide & Converter`,
    description: `Check the exact ${brand.name} size chart in inches and cm for ${categoryNames}. Learn how ${brand.name} (${brand.origin}) fits and decode your perfect size instantly on Inchi Tape.`,
    path: `/size-chart/${brand.slug}`,
    keywords: [
      `${brand.name} size chart`,
      `${brand.name} size chart India`,
      `${brand.name} size guide inches cm`,
      `${brand.name} fit review`,
      ...brand.categories.map(
        (c) => `${brand.name} ${CATEGORY_LABELS[c]} size chart`
      ),
    ],
  });
}

export default async function BrandSizeChartPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = BRANDS.find((b) => b.slug === slug);

  if (!brand) {
    notFound();
  }

  const peerBrands = BRANDS.filter(
    (b) => b.region === brand.region && b.slug !== brand.slug
  ).slice(0, 6);

  const brandFaqs: Array<[string, string]> = [
    [
      `How does ${brand.name} sizing run compared to other brands in India?`,
      `${brand.name} uses a ${brand.origin} (${brand.cutStyle}). ${brand.fabricNote}`,
    ],
    [
      `Which garment categories are included in this ${brand.name} size chart?`,
      `This page covers ${brand.name} measurements in both inches and centimeters for ${brand.categories
        .map((c) => CATEGORY_LABELS[c])
        .join(", ")}.`,
    ],
    [
      `How can I find my exact ${brand.name} size without guessing?`,
      `Enter your chest, waist, and shoulder measurements once in Inchi Tape's Measurement Studio or World Size Decoder to see your exact ${brand.name} size and zone-by-zone ease breakdown.`,
    ],
  ];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brand Size Charts", path: "/size-chart" },
            { name: `${brand.name} Size Chart`, path: `/size-chart/${brand.slug}` },
          ]),
          buildFaqSchema(brandFaqs),
        ]}
      />
      <Nav />

      <article className="mx-auto max-w-6xl px-5 pb-20 pt-10 md:px-10">
        <Link
          href="/size-chart"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-ink"
        >
          <ArrowLeft size={14} /> All 28 Brand Size Charts
        </Link>

        <header className="mt-5 flex flex-wrap items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-tape px-3.5 py-1 font-mono text-xs font-extrabold text-ink">
                {brand.region.toUpperCase()} · {brand.country.toUpperCase()}
              </span>
              <span className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 font-mono text-xs font-bold text-neutral-600">
                {brand.origin}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              {brand.name} Size Chart (Inches &amp; CM)
            </h1>
            <p className="mt-3 text-base leading-7 text-neutral-600">
              {brand.cutStyle}. {brand.fabricNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/checker?q=${encodeURIComponent(brand.name)}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800"
            >
              <Sparkles size={16} className="text-tape" /> Decode My {brand.name} Size
            </Link>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3.5 text-sm font-bold text-ink transition hover:border-ink"
            >
              <Ruler size={16} /> Edit My Measurements
            </Link>
          </div>
        </header>

        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 text-sm leading-6 text-neutral-700">
          <Info size={16} className="mr-2 inline text-ink" />
          <strong>Fit Tip for {brand.name}:</strong> {brand.fabricNote} All measurements below
          reflect garment dimensions in both <strong>inches (″)</strong> and{" "}
          <strong>centimeters (cm)</strong>.
        </div>

        {/* Category Tables */}
        <div className="mt-10 space-y-10">
          {brand.categories.map((cat: GarmentCategory) => {
            const rows = brand.charts[cat];
            if (!rows || rows.length === 0) return null;
            const hasChest = rows.some((r) => r.chest !== undefined);
            const hasShoulder = rows.some((r) => r.shoulder !== undefined);
            const hasWaist = rows.some((r) => r.waist !== undefined);
            const hasHip = rows.some((r) => r.hip !== undefined);
            const hasInseam = rows.some((r) => r.inseam !== undefined);

            return (
              <section
                key={cat}
                className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-400">
                      {brand.name} · {CATEGORY_LABELS[cat]}
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold">
                      {brand.name} {CATEGORY_LABELS[cat]} Size Chart
                    </h2>
                  </div>
                  <Link
                    href={`/checker?q=${encodeURIComponent(brand.name)}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-ink underline decoration-tape decoration-2 underline-offset-4"
                  >
                    Compare against my body <ArrowUpRight size={14} />
                  </Link>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-neutral-200 font-mono text-xs uppercase text-neutral-500">
                        <th className="py-3 pr-4">Tag Size</th>
                        {hasChest && <th className="py-3 px-4">Chest (in / cm)</th>}
                        {hasShoulder && <th className="py-3 px-4">Shoulder (in / cm)</th>}
                        {hasWaist && <th className="py-3 px-4">Waist (in / cm)</th>}
                        {hasHip && <th className="py-3 px-4">Hip (in / cm)</th>}
                        {hasInseam && <th className="py-3 pl-4">Inseam (in / cm)</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.size} className="border-b border-neutral-100">
                          <td className="py-3.5 pr-4 font-mono font-extrabold text-ink">
                            {row.size}
                            {row.euLabel && (
                              <span className="ml-2 text-xs font-normal text-neutral-500">
                                ({row.euLabel})
                              </span>
                            )}
                          </td>
                          {hasChest && (
                            <td className="py-3.5 px-4 font-mono">
                              {row.chest !== undefined
                                ? `${row.chest}″ / ${inToCm(row.chest)} cm`
                                : "—"}
                            </td>
                          )}
                          {hasShoulder && (
                            <td className="py-3.5 px-4 font-mono">
                              {row.shoulder !== undefined
                                ? `${row.shoulder}″ / ${inToCm(row.shoulder)} cm`
                                : "—"}
                            </td>
                          )}
                          {hasWaist && (
                            <td className="py-3.5 px-4 font-mono">
                              {row.waist !== undefined
                                ? `${row.waist}″ / ${inToCm(row.waist)} cm`
                                : "—"}
                            </td>
                          )}
                          {hasHip && (
                            <td className="py-3.5 px-4 font-mono">
                              {row.hip !== undefined
                                ? `${row.hip}″ / ${inToCm(row.hip)} cm`
                                : "—"}
                            </td>
                          )}
                          {hasInseam && (
                            <td className="py-3.5 pl-4 font-mono">
                              {row.inseam !== undefined
                                ? `${row.inseam}″ / ${inToCm(row.inseam)} cm`
                                : "—"}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}
        </div>

        {/* Brand FAQs */}
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight">
            {brand.name} Sizing FAQs
          </h2>
          <div className="mt-5 space-y-3">
            {brandFaqs.map(([q, a]) => (
              <details
                key={q}
                open
                className="rounded-2xl border border-neutral-200 bg-white p-5"
              >
                <summary className="cursor-pointer font-bold text-ink">{q}</summary>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related Regional Brands */}
        {peerBrands.length > 0 && (
          <section className="mt-14 border-t border-neutral-200 pt-10">
            <h2 className="text-xl font-extrabold">
              More {brand.region} Brand Size Charts
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {peerBrands.map((peer) => (
                <Link
                  key={peer.slug}
                  href={`/size-chart/${peer.slug}`}
                  className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-ink transition hover:border-ink hover:bg-tape/20"
                >
                  {peer.name} Size Chart →
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <Footer />
    </main>
  );
}

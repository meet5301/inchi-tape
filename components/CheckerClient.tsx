"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Globe2,
  Info,
  Layers,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  BRANDS,
  BrandRegion,
  CATEGORY_LABELS,
  FitPreference,
  GarmentCategory,
  INTERNATIONAL_SIZE_MATRIX,
  recommendAcrossBrands,
  REGIONS,
  SizeProfile,
} from "@/lib/sizing";
import { getActiveProfile, loadProfiles, setActiveProfileId } from "@/lib/storage";

function statusColor(status: string) {
  switch (status) {
    case "Spot-On":
      return "bg-emerald-100 text-emerald-900 border-emerald-200";
    case "Roomy":
      return "bg-amber-100 text-amber-900 border-amber-200";
    case "Snug":
      return "bg-sky-100 text-sky-900 border-sky-200";
    default:
      return "bg-rose-100 text-rose-900 border-rose-200";
  }
}

export default function CheckerClient() {
  const params = useSearchParams();
  const initialQuery = params.get("q") || "";

  const [profiles, setProfiles] = useState<SizeProfile[]>([]);
  const [activeId, setActiveId] = useState("");
  const [category, setCategory] = useState<GarmentCategory>("tshirt");
  const [fit, setFit] = useState<FitPreference>("regular");
  const [chest, setChest] = useState(38);
  const [waist, setWaist] = useState(32);
  const [shoulder, setShoulder] = useState(17.5);
  const [hip, setHip] = useState(39);

  const [regionFilter, setRegionFilter] = useState<BrandRegion | "All">("All");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [viewMode, setViewMode] = useState<"compare" | "inspect" | "world">("compare");
  const [selectedBrandSlug, setSelectedBrandSlug] = useState("zara");

  useEffect(() => {
    const q = params.get("q");
    if (q !== null) setSearchQuery(q);
  }, [params]);

  useEffect(() => {
    const list = loadProfiles();
    const active = getActiveProfile();
    setProfiles(list);
    setActiveId(active.id);
    setFit(active.fit);
    setChest(active.measurements.chest ?? 38);
    setWaist(active.measurements.waist ?? 32);
    setShoulder(active.measurements.shoulder ?? 17.5);
    setHip(active.measurements.hip ?? 39);
  }, []);

  const handleProfileChange = (id: string) => {
    const found = profiles.find((p) => p.id === id);
    if (!found) return;
    setActiveId(id);
    setActiveProfileId(id);
    setFit(found.fit);
    setChest(found.measurements.chest ?? 38);
    setWaist(found.measurements.waist ?? 32);
    setShoulder(found.measurements.shoulder ?? 17.5);
    setHip(found.measurements.hip ?? 39);
  };

  const recommendations = useMemo(() => {
    return recommendAcrossBrands(
      category,
      { chest, waist, hip, shoulder, inseam: 31 },
      fit,
      regionFilter
    );
  }, [category, fit, regionFilter, chest, waist, hip, shoulder]);

  const filteredRecommendations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recommendations;
    return recommendations.filter(
      (r) =>
        r.brandName.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q) ||
        r.origin.toLowerCase().includes(q)
    );
  }, [recommendations, searchQuery]);

  const activeBrandSlug = filteredRecommendations.some(
    (r) => r.brandSlug === selectedBrandSlug
  )
    ? selectedBrandSlug
    : filteredRecommendations[0]?.brandSlug || "zara";

  const inspectedBrand = filteredRecommendations.find(
    (r) => r.brandSlug === activeBrandSlug
  );
  const inspectedBrandMeta = BRANDS.find((b) => b.slug === activeBrandSlug);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Nav />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
              GLOBAL &amp; INDIAN SIZE DECODER ({BRANDS.length} BRANDS)
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
              Your size across the world.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-neutral-600">
              Instant 100% browser-side size comparison across Indian, US, UK, European, and
              Japanese clothing brands—zero server calls.
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-full border border-neutral-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setViewMode("compare")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                viewMode === "compare" ? "bg-ink text-white" : "text-neutral-600"
              }`}
            >
              <Layers size={14} /> Compare Brands ({filteredRecommendations.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode("inspect")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                viewMode === "inspect" ? "bg-ink text-white" : "text-neutral-600"
              }`}
            >
              <Table2 size={14} /> Chart Inspector
            </button>
            <button
              type="button"
              onClick={() => setViewMode("world")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                viewMode === "world" ? "bg-ink text-white" : "text-neutral-600"
              }`}
            >
              <Globe2 size={14} /> IN/US/UK/EU/JP Table
            </button>
          </div>
        </div>

        {/* Control Deck */}
        <div className="mt-8 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-6">
            <label className="text-xs font-bold text-neutral-500 md:col-span-2">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                <SlidersHorizontal size={13} /> Saved Fit Preset
              </span>
              <select
                value={activeId}
                onChange={(e) => handleProfileChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2.5 text-sm font-bold text-ink outline-none focus:border-ink"
              >
                {profiles.map((p, idx) => (
                  <option key={p.id} value={p.id}>
                    Preset {idx + 1} ({p.measurements.chest}″ chest · {p.fit})
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-bold text-neutral-500">
              <span className="uppercase tracking-wider">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GarmentCategory)}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2.5 text-sm font-bold text-ink outline-none focus:border-ink"
              >
                {(Object.keys(CATEGORY_LABELS) as GarmentCategory[]).map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-bold text-neutral-500">
              <span className="uppercase tracking-wider">Fit Style</span>
              <select
                value={fit}
                onChange={(e) => setFit(e.target.value as FitPreference)}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2.5 text-sm font-bold capitalize text-ink outline-none focus:border-ink"
              >
                <option value="slim">Slim</option>
                <option value="regular">Regular</option>
                <option value="relaxed">Relaxed</option>
              </select>
            </label>

            <label className="text-xs font-bold text-neutral-500">
              <span className="uppercase tracking-wider">Chest (in)</span>
              <input
                type="number"
                step={0.5}
                min={26}
                max={60}
                value={chest}
                onChange={(e) => setChest(Number(e.target.value))}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2.5 font-mono text-sm font-bold text-ink outline-none focus:border-ink"
              />
            </label>

            <label className="text-xs font-bold text-neutral-500">
              <span className="uppercase tracking-wider">Waist (in)</span>
              <input
                type="number"
                step={0.5}
                min={22}
                max={56}
                value={waist}
                onChange={(e) => setWaist(Number(e.target.value))}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2.5 font-mono text-sm font-bold text-ink outline-none focus:border-ink"
              />
            </label>
          </div>

          {viewMode !== "world" && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {(["All", ...REGIONS] as (BrandRegion | "All")[]).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegionFilter(reg)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      regionFilter === reg
                        ? "bg-tape text-ink"
                        : "bg-paper text-neutral-600 hover:text-ink"
                    }`}
                  >
                    {reg === "All" ? `All World (${BRANDS.length})` : reg}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Zara, Nike, M&S, Raymond..."
                  aria-label="Search clothing brands"
                  className="w-full rounded-full border border-neutral-200 bg-paper py-2 pl-9 pr-4 text-xs font-semibold outline-none focus:border-ink"
                />
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                Shoulder: <strong className="font-mono text-ink">{shoulder}″</strong>
              </span>
              <span>
                Hip: <strong className="font-mono text-ink">{hip}″</strong>
              </span>
              <Link href="/profile" className="font-bold text-ink underline">
                Edit all 8 measurements →
              </Link>
            </div>
            <div className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <ShieldCheck size={15} />
              Calculated locally on your device—nothing sent to any server
            </div>
          </div>
        </div>

        {/* VIEW 1: COMPARE ALL BRANDS */}
        {viewMode === "compare" && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecommendations.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                No brands matched &ldquo;{searchQuery}&rdquo; in {CATEGORY_LABELS[category]}. Try
                clearing search or selecting &ldquo;All World&rdquo;.
              </div>
            ) : (
              filteredRecommendations.map((rec) => (
                <article
                  key={rec.brandSlug}
                  className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:border-ink/40 hover:shadow-card"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/size-chart/${rec.brandSlug}`}
                            className="text-lg font-extrabold hover:underline"
                          >
                            {rec.brandName}
                          </Link>
                          <span className="rounded-full bg-paper px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-500">
                            {rec.country}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-neutral-500">{rec.origin}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block rounded-xl bg-ink px-3.5 py-1.5 font-mono text-2xl font-bold text-tape">
                          {rec.recommendedSize}
                        </span>
                        {rec.euLabel && (
                          <p className="mt-1 font-mono text-[10px] font-bold text-neutral-400">
                            {rec.euLabel}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-neutral-600">{rec.fitTag}</span>
                        <span className="font-mono text-ink">{rec.confidence}% match</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-paper">
                        <div
                          className="h-full rounded-full bg-tape transition-all"
                          style={{ width: `${rec.confidence}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {rec.zones.map((z) => (
                        <span
                          key={z.zone}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${statusColor(
                            z.status
                          )}`}
                        >
                          {z.zone}: {z.easeIn >= 0 ? "+" : ""}
                          {z.easeIn}″ ({z.status})
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-xs leading-5 text-neutral-600">{rec.reason}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs">
                    <span className="text-neutral-500">
                      Backup size: <strong className="font-mono text-ink">{rec.nextBestSize}</strong>
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/size-chart/${rec.brandSlug}`}
                        className="font-semibold text-neutral-500 hover:text-ink hover:underline"
                      >
                        Full chart
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBrandSlug(rec.brandSlug);
                          setViewMode("inspect");
                        }}
                        className="inline-flex items-center gap-1 font-bold text-ink hover:underline"
                      >
                        Inspect <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* VIEW 2: SINGLE BRAND CHART INSPECTOR */}
        {viewMode === "inspect" && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="max-h-[600px] space-y-2 overflow-y-auto pr-1 lg:col-span-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500">
                Brands with {CATEGORY_LABELS[category]} ({filteredRecommendations.length})
              </p>
              {filteredRecommendations.map((rec) => (
                <button
                  key={rec.brandSlug}
                  type="button"
                  onClick={() => setSelectedBrandSlug(rec.brandSlug)}
                  className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    activeBrandSlug === rec.brandSlug
                      ? "border-ink bg-ink text-white"
                      : "border-neutral-200 bg-white hover:border-ink/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold">{rec.brandName}</p>
                    <p
                      className={`text-xs ${
                        activeBrandSlug === rec.brandSlug
                          ? "text-white/65"
                          : "text-neutral-500"
                      }`}
                    >
                      {rec.country} · {rec.origin}
                    </p>
                  </div>
                  <span
                    className={`rounded-lg px-3 py-1 font-mono text-sm font-bold ${
                      activeBrandSlug === rec.brandSlug
                        ? "bg-tape text-ink"
                        : "bg-paper text-ink"
                    }`}
                  >
                    {rec.recommendedSize}
                  </span>
                </button>
              ))}
            </div>

            {inspectedBrand && (
              <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8 lg:col-span-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-tape/25 px-3 py-1 text-xs font-extrabold">
                      <Sparkles size={13} />
                      {inspectedBrand.confidence}% FIT CONFIDENCE · {inspectedBrand.country}
                    </span>
                    <h2 className="mt-3 text-3xl font-extrabold">
                      {inspectedBrand.brandName} · Size {inspectedBrand.recommendedSize}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-500">
                      {inspectedBrandMeta?.cutStyle}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-ink px-5 py-3 text-center text-white">
                    <p className="text-[10px] font-bold tracking-widest text-white/60">
                      RECOMMENDED
                    </p>
                    <p className="font-mono text-3xl font-bold text-tape">
                      {inspectedBrand.recommendedSize}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-paper p-4 text-sm leading-6 text-neutral-700">
                  <Info size={16} className="mr-2 inline text-ink" />
                  {inspectedBrand.reason}
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-neutral-200 font-mono text-xs uppercase text-neutral-500">
                        <th className="py-3 pr-4">Tag Size</th>
                        {inspectedBrand.chartRows[0]?.chest !== undefined && (
                          <th className="py-3 px-4">Garment Chest</th>
                        )}
                        {inspectedBrand.chartRows[0]?.shoulder !== undefined && (
                          <th className="py-3 px-4">Shoulder</th>
                        )}
                        {inspectedBrand.chartRows[0]?.waist !== undefined && (
                          <th className="py-3 px-4">Waist</th>
                        )}
                        {inspectedBrand.chartRows[0]?.hip !== undefined && (
                          <th className="py-3 px-4">Hip</th>
                        )}
                        <th className="py-3 pl-4 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inspectedBrand.chartRows.map((row) => {
                        const isBest = row.size === inspectedBrand.recommendedSize;
                        const isBackup = row.size === inspectedBrand.nextBestSize;
                        return (
                          <tr
                            key={row.size}
                            className={`border-b border-neutral-100 ${
                              isBest ? "bg-tape/25 font-bold" : ""
                            }`}
                          >
                            <td className="py-3.5 pr-4 font-mono font-bold">
                              {row.size}
                              {row.euLabel && (
                                <span className="ml-2 text-xs font-normal text-neutral-500">
                                  ({row.euLabel})
                                </span>
                              )}
                            </td>
                            {row.chest !== undefined && (
                              <td className="py-3.5 px-4 font-mono">
                                {row.chest}″{" "}
                                <span className="text-xs text-neutral-500">
                                  ({row.chest - chest >= 0 ? "+" : ""}
                                  {(row.chest - chest).toFixed(1)}″)
                                </span>
                              </td>
                            )}
                            {row.shoulder !== undefined && (
                              <td className="py-3.5 px-4 font-mono">{row.shoulder}″</td>
                            )}
                            {row.waist !== undefined && (
                              <td className="py-3.5 px-4 font-mono">
                                {row.waist}″{" "}
                                {category === "jeans" && (
                                  <span className="text-xs text-neutral-500">
                                    ({row.waist - waist >= 0 ? "+" : ""}
                                    {(row.waist - waist).toFixed(1)}″)
                                  </span>
                                )}
                              </td>
                            )}
                            {row.hip !== undefined && (
                              <td className="py-3.5 px-4 font-mono">{row.hip}″</td>
                            )}
                            <td className="py-3.5 pl-4 text-right text-xs">
                              {isBest ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 font-bold text-tape">
                                  <Check size={12} /> Best Match
                                </span>
                              ) : isBackup ? (
                                <span className="rounded-full bg-neutral-100 px-2.5 py-1 font-semibold text-neutral-600">
                                  Next Best
                                </span>
                              ) : (
                                <span className="text-neutral-400">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 text-right text-xs">
                  <Link
                    href={`/size-chart/${inspectedBrand.brandSlug}`}
                    className="font-bold text-ink underline"
                  >
                    Open full {inspectedBrand.brandName} size guide (Inches &amp; CM) →
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: INTERNATIONAL IN / US / UK / EU / JP CONVERTER */}
        {viewMode === "world" && (
          <div className="mt-8 space-y-8">
            <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
              <h2 className="text-2xl font-extrabold">
                Men&apos;s Global Size Matrix (India / US / UK / EU / Japan)
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Why tags confuse shoppers worldwide: an Indian/US <strong>M</strong> equals an EU{" "}
                <strong>48–50</strong> and a Japanese <strong>L</strong>.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 font-mono text-xs uppercase text-neutral-500">
                      <th className="py-3 pr-4">Alpha</th>
                      <th className="py-3 px-4">India</th>
                      <th className="py-3 px-4">USA</th>
                      <th className="py-3 px-4">UK</th>
                      <th className="py-3 px-4">Europe (EU)</th>
                      <th className="py-3 px-4">Japan (Asia)</th>
                      <th className="py-3 pl-4">Body Chest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INTERNATIONAL_SIZE_MATRIX.menTops.map((row) => (
                      <tr key={row.alpha} className="border-b border-neutral-100">
                        <td className="py-3.5 pr-4 font-mono font-extrabold">{row.alpha}</td>
                        <td className="py-3.5 px-4 font-mono">{row.inTag}</td>
                        <td className="py-3.5 px-4 font-mono">{row.us}</td>
                        <td className="py-3.5 px-4 font-mono">{row.uk}</td>
                        <td className="py-3.5 px-4 font-mono">{row.eu}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-amber-800">{row.jp}</td>
                        <td className="py-3.5 pl-4 font-mono">{row.chestIn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
              <h2 className="text-2xl font-extrabold">
                Women&apos;s Global Size Matrix (India / US / UK / EU / Japan)
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Indian ethnic &amp; western labels (e.g. Biba 34 = M, UK 12, US 8, EU 40).
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 font-mono text-xs uppercase text-neutral-500">
                      <th className="py-3 pr-4">Alpha</th>
                      <th className="py-3 px-4">India</th>
                      <th className="py-3 px-4">USA</th>
                      <th className="py-3 px-4">UK</th>
                      <th className="py-3 px-4">Europe (EU)</th>
                      <th className="py-3 px-4">Japan</th>
                      <th className="py-3 pl-4">Bust (Inches)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {INTERNATIONAL_SIZE_MATRIX.womenTops.map((row) => (
                      <tr key={row.alpha} className="border-b border-neutral-100">
                        <td className="py-3.5 pr-4 font-mono font-extrabold">{row.alpha}</td>
                        <td className="py-3.5 px-4 font-mono">{row.inTag}</td>
                        <td className="py-3.5 px-4 font-mono">{row.us}</td>
                        <td className="py-3.5 px-4 font-mono">{row.uk}</td>
                        <td className="py-3.5 px-4 font-mono">{row.eu}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-amber-800">{row.jp}</td>
                        <td className="py-3.5 pl-4 font-mono">{row.chestIn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}

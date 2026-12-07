"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, SlidersHorizontal, Sparkles } from "lucide-react";
import {
  BRANDS,
  BrandRegion,
  CATEGORY_LABELS,
  FitPreference,
  GarmentCategory,
  REGIONS,
  recommendAcrossBrands,
} from "@/lib/sizing";
import { getActiveProfile } from "@/lib/storage";

export default function LiveBrandTranslator() {
  const [chest, setChest] = useState(38);
  const [waist, setWaist] = useState(32);
  const [shoulder, setShoulder] = useState(17.5);
  const [category, setCategory] = useState<GarmentCategory>("tshirt");
  const [fit, setFit] = useState<FitPreference>("regular");
  const [region, setRegion] = useState<BrandRegion | "All">("All");
  const [profileLoadedName, setProfileLoadedName] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      const p = getActiveProfile();
      if (p?.measurements?.chest) {
        setChest(p.measurements.chest);
        setWaist(p.measurements.waist ?? 32);
        setShoulder(p.measurements.shoulder ?? 17.5);
        setFit(p.fit);
        setProfileLoadedName(`${p.measurements.chest}″ Chest · ${p.fit}`);
      }
    };
    sync();
    window.addEventListener("inchi-profile-updated", sync);
    return () => window.removeEventListener("inchi-profile-updated", sync);
  }, []);

  const results = useMemo(() => {
    const all = recommendAcrossBrands(
      category,
      {
        chest,
        waist,
        hip: waist + 7,
        shoulder,
        inseam: 31,
      },
      fit,
      region
    );
    return all.slice(0, 8);
  }, [category, chest, waist, shoulder, fit, region]);

  return (
    <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-9">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tape/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink">
            <Sparkles size={13} />
            Live Size Translator
          </span>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">
            Same body. Different sizes everywhere.
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            Adjust your measurements below and watch why one &ldquo;M&rdquo; never fits all brands.
          </p>
        </div>
        {profileLoadedName && (
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-paper px-4 py-2 text-xs font-bold hover:border-ink"
          >
            <CheckCircle2 size={14} className="text-emerald-600" />
            Synced: {profileLoadedName}
          </Link>
        )}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 rounded-2xl bg-paper p-5 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-neutral-500">
            <SlidersHorizontal size={14} />
            Your Measurements
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold">
              <span>Chest</span>
              <span className="font-mono text-ink">{chest}″</span>
            </div>
            <input
              type="range"
              min={32}
              max={48}
              step={0.5}
              value={chest}
              onChange={(e) => setChest(Number(e.target.value))}
              className="mt-2 w-full accent-ink"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold">
              <span>Shoulder Width</span>
              <span className="font-mono text-ink">{shoulder}″</span>
            </div>
            <input
              type="range"
              min={15}
              max={21}
              step={0.1}
              value={shoulder}
              onChange={(e) => setShoulder(Number(e.target.value))}
              className="mt-2 w-full accent-ink"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold">
              <span>Waist</span>
              <span className="font-mono text-ink">{waist}″</span>
            </div>
            <input
              type="range"
              min={26}
              max={44}
              step={0.5}
              value={waist}
              onChange={(e) => setWaist(Number(e.target.value))}
              className="mt-2 w-full accent-ink"
            />
          </div>

          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
              Category
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(Object.keys(CATEGORY_LABELS) as GarmentCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                    category === cat
                      ? "bg-ink text-white"
                      : "border border-neutral-200 bg-white text-neutral-700 hover:border-ink"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
              Fit Preference
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["slim", "regular", "relaxed"] as FitPreference[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFit(f)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold capitalize transition ${
                    fit === f
                      ? "bg-tape text-ink"
                      : "border border-neutral-200 bg-white text-neutral-700 hover:border-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Brand Cards */}
        <div className="lg:col-span-7">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {(["All", ...REGIONS] as (BrandRegion | "All")[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  region === r
                    ? "bg-ink text-white"
                    : "border border-neutral-200 bg-paper text-neutral-600 hover:border-ink"
                }`}
              >
                {r === "All" ? `Top World (${BRANDS.length})` : r}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {results.map((rec) => {
              const primaryZone = rec.zones[0];
              return (
                <div
                  key={rec.brandSlug}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-4 transition hover:border-ink/40 hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-extrabold text-ink">{rec.brandName}</p>
                      <p className="text-[11px] font-medium text-neutral-500">
                        {rec.country} · {rec.origin}
                      </p>
                    </div>
                    <span className="rounded-lg bg-ink px-3 py-1 font-mono text-lg font-bold text-tape">
                      {rec.recommendedSize}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
                    <span className="font-semibold text-neutral-600">
                      {primaryZone
                        ? `${primaryZone.zone}: ${primaryZone.easeIn >= 0 ? "+" : ""}${primaryZone.easeIn}″ ease`
                        : rec.fitTag}
                    </span>
                    <span className="rounded-full bg-tape/25 px-2.5 py-0.5 font-mono font-bold text-ink">
                      {rec.confidence}% match
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F2F0E9] px-5 py-4">
            <p className="text-xs leading-5 text-neutral-600">
              <strong className="text-ink">Notice the difference?</strong> Same {chest}″ chest,
              yet brands recommend completely different tags. Save all 8 measurements once.
            </p>
            <Link
              href="/checker"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-neutral-800"
            >
              Full Size Decoder <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

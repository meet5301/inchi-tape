"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Lock, Ruler, Sparkles } from "lucide-react";
import {
  BRANDS,
  CATEGORY_LABELS,
  FitPreference,
  GarmentCategory,
  recommendForBrand,
} from "@/lib/sizing";
import { getActiveProfile } from "@/lib/storage";

function WidgetBody() {
  const params = useSearchParams();
  const brandSlug = params.get("brand") || "snitch";
  const paramCategory = (params.get("category") || "shirt") as GarmentCategory;

  const brand = BRANDS.find((b) => b.slug === brandSlug) || BRANDS[2];
  const validCategory: GarmentCategory = brand.categories.includes(paramCategory)
    ? paramCategory
    : brand.categories[0];

  const [chest, setChest] = useState(38);
  const [waist, setWaist] = useState(32);
  const [fit, setFit] = useState<FitPreference>("regular");
  const [loadedLocal, setLoadedLocal] = useState(false);

  useEffect(() => {
    const active = getActiveProfile();
    if (active?.measurements) {
      setChest(active.measurements.chest ?? 38);
      setWaist(active.measurements.waist ?? 32);
      setFit(active.fit);
      setLoadedLocal(true);
    }
  }, []);

  const rec = useMemo(() => {
    return recommendForBrand(
      brand.slug,
      validCategory,
      { chest, waist, shoulder: 17.5, hip: waist + 7 },
      fit
    );
  }, [brand.slug, validCategory, chest, waist, fit]);

  const applyToStore = () => {
    if (!rec) return;
    if (window.parent !== window) {
      window.parent.postMessage(
        {
          type: "INCHI_SIZE_SELECTED",
          brand: brand.slug,
          category: validCategory,
          size: rec.recommendedSize,
          confidence: rec.confidence,
        },
        "*"
      );
    }
  };

  return (
    <div className="min-h-screen bg-paper p-5 text-ink">
      <div className="mx-auto max-w-md rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div className="flex items-center gap-2 font-extrabold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-tape">
              <Ruler size={15} />
            </span>
            <span className="text-sm">inchi tape.</span>
          </div>
          <span className="rounded-full bg-paper px-2.5 py-1 font-mono text-[10px] font-bold text-neutral-600">
            {brand.name} · {CATEGORY_LABELS[validCategory]}
          </span>
        </div>

        {loadedLocal && (
          <p className="mt-3 text-xs font-semibold text-emerald-700">
            ✓ Loaded your saved device measurements
          </p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          {validCategory === "jeans" ? (
            <label className="text-xs font-bold text-neutral-500">
              Waist (inches)
              <input
                type="number"
                step={0.5}
                value={waist}
                onChange={(e) => setWaist(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2 font-mono text-sm font-bold text-ink"
              />
            </label>
          ) : (
            <label className="text-xs font-bold text-neutral-500">
              Chest (inches)
              <input
                type="number"
                step={0.5}
                value={chest}
                onChange={(e) => setChest(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2 font-mono text-sm font-bold text-ink"
              />
            </label>
          )}

          <label className="text-xs font-bold text-neutral-500">
            Fit Style
            <select
              value={fit}
              onChange={(e) => setFit(e.target.value as FitPreference)}
              className="mt-1 w-full rounded-xl border border-neutral-200 bg-paper px-3 py-2 text-sm font-bold text-ink"
            >
              <option value="slim">Slim</option>
              <option value="regular">Regular</option>
              <option value="relaxed">Relaxed</option>
            </select>
          </label>
        </div>

        <div className="mt-5 rounded-2xl bg-ink p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-widest text-white/60">
                YOUR RECOMMENDED SIZE
              </p>
              <p className="mt-1 font-mono text-4xl font-bold text-tape">
                {rec ? rec.recommendedSize : "…"}
              </p>
            </div>
            {rec && (
              <span className="inline-flex items-center gap-1 rounded-full bg-tape px-3 py-1 font-mono text-xs font-extrabold text-ink">
                <Sparkles size={12} /> {rec.confidence}% match
              </span>
            )}
          </div>
          {rec && (
            <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-5 text-white/75">
              {rec.reason}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={applyToStore}
          disabled={!rec}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-tape py-3 text-sm font-extrabold text-ink transition hover:brightness-95 disabled:opacity-50"
        >
          <Check size={16} /> Select Size {rec?.recommendedSize || ""} on Store
        </button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
          <Lock size={11} /> 100% browser-side · zero raw data sent anywhere.
        </p>
      </div>
    </div>
  );
}

export default function WidgetClient() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center text-xs text-neutral-500">
          Loading Inchi Tape Widget...
        </div>
      }
    >
      <WidgetBody />
    </Suspense>
  );
}

"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Plus,
  Ruler,
  Shirt,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  BodyBuild,
  BodyMeasurements,
  cmToIn,
  estimateBodyMeasurements,
  FitPreference,
  inToCm,
  MeasurementUnit,
  recommendAcrossBrands,
  SizeProfile,
} from "@/lib/sizing";
import {
  getActiveProfileId,
  loadProfiles,
  saveProfiles,
  setActiveProfileId,
} from "@/lib/storage";

const MEASURE_GUIDES: Record<
  keyof BodyMeasurements,
  { label: string; tip: string }
> = {
  heightCm: {
    label: "Height",
    tip: "Stand barefoot straight against a wall and measure from floor to crown.",
  },
  weightKg: {
    label: "Weight",
    tip: "Used only in Quick Estimator to calibrate torso volume and waist proportion.",
  },
  chest: {
    label: "Chest / Bust",
    tip: "Wrap tape horizontally around the fullest part of your chest, under your arms. Keep 1 finger of slack.",
  },
  waist: {
    label: "Natural Waist",
    tip: "Measure around where your trousers normally sit—usually 1–2 fingers below your navel.",
  },
  hip: {
    label: "Hip / Seat",
    tip: "Stand with feet together and measure around the widest part of your hips/seat.",
  },
  shoulder: {
    label: "Shoulder Width",
    tip: "Measure straight across your upper back from the outer edge of one shoulder bone to the other.",
  },
  sleeve: {
    label: "Sleeve Length",
    tip: "From the shoulder seam point down the outside of a slightly bent arm to your wrist bone.",
  },
  inseam: {
    label: "Inseam",
    tip: "Measure along the inside leg from the crotch seam down to where you want jeans to break.",
  },
};

export default function ProfileClient() {
  const [profiles, setProfiles] = useState<SizeProfile[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [draft, setDraft] = useState<SizeProfile | null>(null);
  const [focusedField, setFocusedField] = useState<keyof BodyMeasurements>("chest");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const list = loadProfiles();
    const currentId = getActiveProfileId();
    const active = list.find((p) => p.id === currentId) || list[0];
    setProfiles(list);
    setActiveId(active.id);
    setDraft(active);
  }, []);

  const switchProfile = (id: string) => {
    const found = profiles.find((p) => p.id === id);
    if (!found) return;
    setActiveId(id);
    setActiveProfileId(id);
    setDraft(found);
    setSavedToast(false);
  };

  const createNewPreset = () => {
    const newId = `preset-${Date.now()}`;
    const created: SizeProfile = {
      id: newId,
      name: `Fit Preset ${profiles.length + 1}`,
      relation: "Other",
      mode: "quick",
      build: "average",
      fit: "regular",
      unit: "in",
      measurements: estimateBodyMeasurements(170, 66, "average"),
      updatedAt: new Date().toISOString(),
    };
    const next = [...profiles, created];
    setProfiles(next);
    saveProfiles(next);
    setActiveId(newId);
    setActiveProfileId(newId);
    setDraft(created);
  };

  const deleteCurrentPreset = () => {
    if (!draft || profiles.length <= 1) return;
    const remaining = profiles.filter((p) => p.id !== draft.id);
    setProfiles(remaining);
    saveProfiles(remaining);
    setActiveId(remaining[0].id);
    setActiveProfileId(remaining[0].id);
    setDraft(remaining[0]);
  };

  const updateDraft = (patch: Partial<SizeProfile>) => {
    setDraft((prev) => (prev ? { ...prev, ...patch } : prev));
    setSavedToast(false);
  };

  const updateMeasurement = (key: keyof BodyMeasurements, displayVal: string) => {
    if (!draft) return;
    const numeric = parseFloat(displayVal);
    if (Number.isNaN(numeric)) {
      updateDraft({
        measurements: { ...draft.measurements, [key]: undefined },
      });
      return;
    }
    const storedInches =
      key === "heightCm" || key === "weightKg"
        ? numeric
        : draft.unit === "cm"
          ? cmToIn(numeric)
          : numeric;

    updateDraft({
      measurements: {
        ...draft.measurements,
        [key]: storedInches,
      },
    });
  };

  const applyQuickEstimate = (
    heightCm = draft?.measurements.heightCm ?? 172,
    weightKg = draft?.measurements.weightKg ?? 68,
    build: BodyBuild = draft?.build ?? "average"
  ) => {
    if (!draft) return;
    const est = estimateBodyMeasurements(heightCm, weightKg, build);
    updateDraft({
      build,
      measurements: est,
    });
  };

  const handleSave = () => {
    if (!draft) return;
    const chestLabel = draft.measurements.chest ? `${draft.measurements.chest}″ Chest` : "Custom";
    const updated: SizeProfile = {
      ...draft,
      name: `${chestLabel} · ${draft.fit}`,
      updatedAt: new Date().toISOString(),
    };
    const next = profiles.map((p) => (p.id === updated.id ? updated : p));
    setProfiles(next);
    saveProfiles(next);
    setActiveProfileId(updated.id);
    setDraft(updated);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3500);
  };

  const exportJson = () => {
    if (!draft) return;
    const blob = new Blob([JSON.stringify(draft.measurements, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inchi-tape-measurements.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const livePassport = useMemo(() => {
    if (!draft) return [];
    return recommendAcrossBrands("tshirt", draft.measurements, draft.fit).slice(0, 8);
  }, [draft]);

  const liveKurta = useMemo(() => {
    if (!draft) return [];
    return recommendAcrossBrands("kurta", draft.measurements, draft.fit);
  }, [draft]);

  if (!draft) {
    return (
      <main className="min-h-screen bg-paper">
        <Nav />
        <div className="mx-auto max-w-6xl px-5 py-16 text-sm text-neutral-500">
          Loading measurement studio...
        </div>
      </main>
    );
  }

  const displayValue = (key: keyof BodyMeasurements): string => {
    const val = draft.measurements[key];
    if (val === undefined) return "";
    if (key === "heightCm" || key === "weightKg") return String(val);
    return String(draft.unit === "cm" ? inToCm(val) : val);
  };

  const activeGuide = MEASURE_GUIDES[focusedField];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Nav />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
              MEASUREMENT STUDIO · NO LOGIN REQUIRED
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
              Enter your measurements once.
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Stored locally on your device—no account, no name, no server database.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-bold hover:border-ink"
            >
              <Download size={14} /> Export JSON
            </button>
            <Link
              href="/checker"
              className="inline-flex items-center gap-1.5 rounded-full bg-tape px-4 py-2 text-xs font-extrabold text-ink hover:brightness-95"
            >
              Compare All 28 Brands <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Preset Switcher Tabs (No personal names) */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {profiles.map((p, idx) => {
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => switchProfile(p.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "bg-ink text-white"
                    : "border border-neutral-200 bg-white text-neutral-600 hover:border-ink hover:text-ink"
                }`}
              >
                <SlidersHorizontal size={13} />
                Preset {idx + 1} ({p.measurements.chest ?? 38}″)
              </button>
            );
          })}
          <button
            type="button"
            onClick={createNewPreset}
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-neutral-300 bg-white/70 px-4 py-2 text-xs font-bold text-neutral-700 hover:border-ink hover:text-ink"
          >
            <Plus size={14} /> Add Fit Preset
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="space-y-6 rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateDraft({ mode: "quick" })}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    draft.mode === "quick"
                      ? "bg-tape text-ink"
                      : "bg-paper text-neutral-600 hover:text-ink"
                  }`}
                >
                  Quick Estimator
                </button>
                <button
                  type="button"
                  onClick={() => updateDraft({ mode: "detailed" })}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    draft.mode === "detailed"
                      ? "bg-tape text-ink"
                      : "bg-paper text-neutral-600 hover:text-ink"
                  }`}
                >
                  Detailed Tape Measurements
                </button>
              </div>

              <div className="inline-flex rounded-full bg-paper p-1">
                {(["in", "cm"] as MeasurementUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => updateDraft({ unit: u })}
                    className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase ${
                      draft.unit === u ? "bg-ink text-white" : "text-neutral-500"
                    }`}
                  >
                    {u === "in" ? "Inches" : "CM"}
                  </button>
                ))}
              </div>
            </div>

            {draft.mode === "quick" && (
              <div className="rounded-2xl bg-[#F2F0E9] p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-extrabold">Don&apos;t have an inchi tape handy?</p>
                    <p className="text-xs text-neutral-600">
                      Enter height, weight &amp; build—we&apos;ll calculate your chest, waist,
                      shoulder &amp; hip instantly.
                    </p>
                  </div>
                  <Sparkles size={18} className="shrink-0 text-ink" />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-bold">
                    Height (cm)
                    <input
                      type="number"
                      min={120}
                      max={225}
                      value={draft.measurements.heightCm ?? 172}
                      onChange={(e) => {
                        const h = Number(e.target.value);
                        applyQuickEstimate(h, draft.measurements.weightKg ?? 68, draft.build);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 font-mono text-sm font-bold outline-none focus:border-ink"
                    />
                  </label>
                  <label className="text-xs font-bold">
                    Weight (kg)
                    <input
                      type="number"
                      min={30}
                      max={200}
                      value={draft.measurements.weightKg ?? 68}
                      onChange={(e) => {
                        const w = Number(e.target.value);
                        applyQuickEstimate(draft.measurements.heightCm ?? 172, w, draft.build);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 font-mono text-sm font-bold outline-none focus:border-ink"
                    />
                  </label>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-bold">Body Build</p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(["lean", "average", "athletic", "broad"] as BodyBuild[]).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() =>
                          applyQuickEstimate(
                            draft.measurements.heightCm ?? 172,
                            draft.measurements.weightKg ?? 68,
                            b
                          )
                        }
                        className={`rounded-xl px-3 py-2 text-xs font-bold capitalize transition ${
                          draft.build === b
                            ? "bg-ink text-white"
                            : "border border-neutral-200 bg-white text-neutral-700"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-500">
                Body Measurements
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    "chest",
                    "waist",
                    "hip",
                    "shoulder",
                    "sleeve",
                    "inseam",
                    "heightCm",
                    "weightKg",
                  ] as (keyof BodyMeasurements)[]
                ).map((key) => {
                  const meta = MEASURE_GUIDES[key];
                  const unitLabel =
                    key === "heightCm" ? "cm" : key === "weightKg" ? "kg" : draft.unit;
                  return (
                    <label
                      key={key}
                      className={`rounded-2xl border p-3.5 transition ${
                        focusedField === key
                          ? "border-ink bg-tape/10"
                          : "border-neutral-200 bg-paper"
                      }`}
                    >
                      <span className="text-xs font-bold text-neutral-600">{meta.label}</span>
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <input
                          type="number"
                          step="0.5"
                          value={displayValue(key)}
                          onFocus={() => setFocusedField(key)}
                          onChange={(e) => updateMeasurement(key, e.target.value)}
                          placeholder="—"
                          className="w-full bg-transparent font-mono text-lg font-bold text-ink outline-none"
                        />
                        <span className="rounded-lg bg-white px-2 py-1 font-mono text-xs font-bold text-neutral-500">
                          {unitLabel}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-sand/70 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-tape">
                  <Ruler size={17} />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink">
                    How to measure: {activeGuide.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-neutral-600">{activeGuide.tip}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-500">
                Preferred Fit Style
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(["slim", "regular", "relaxed"] as FitPreference[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => updateDraft({ fit: f })}
                    className={`rounded-2xl border p-4 text-left transition ${
                      draft.fit === f
                        ? "border-ink bg-tape/20"
                        : "border-neutral-200 bg-paper hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold capitalize">{f}</span>
                      <Shirt size={16} />
                    </div>
                    <p className="mt-1 text-xs text-neutral-600">
                      {f === "slim"
                        ? "Close tailored silhouette"
                        : f === "regular"
                          ? "Classic comfort & drape"
                          : "Roomy everyday ease"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5">
              {profiles.length > 1 ? (
                <button
                  type="button"
                  onClick={deleteCurrentPreset}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} /> Delete preset
                </button>
              ) : (
                <span className="text-xs text-neutral-400">
                  Saved in your browser only—never uploaded.
                </span>
              )}

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800"
              >
                {savedToast ? (
                  <>
                    <CheckCircle2 size={16} className="text-tape" /> Saved on Device!
                  </>
                ) : (
                  "Save Measurements"
                )}
              </button>
            </div>
          </div>

          {/* Right Live Passport Preview */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[2rem] bg-ink p-6 text-white shadow-soft md:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-[.18em] text-tape">
                    INSTANT BRAND TRANSLATION
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold">Your Live Size Card</h2>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold capitalize">
                  {draft.fit} fit
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-3.5 text-center font-mono text-xs">
                <div>
                  <p className="text-white/50">CHEST</p>
                  <p className="mt-1 text-base font-bold">{draft.measurements.chest ?? "—"}″</p>
                </div>
                <div className="border-x border-white/10">
                  <p className="text-white/50">WAIST</p>
                  <p className="mt-1 text-base font-bold">{draft.measurements.waist ?? "—"}″</p>
                </div>
                <div>
                  <p className="text-white/50">SHOULDER</p>
                  <p className="mt-1 text-base font-bold">
                    {draft.measurements.shoulder ?? "—"}″
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/60">
                Top World &amp; Indian Brands (Tops)
              </p>
              <div className="mt-3 space-y-2.5">
                {livePassport.map((rec) => (
                  <div
                    key={rec.brandSlug}
                    className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold">{rec.brandName}</p>
                      <p className="text-[11px] text-white/60">
                        {rec.country} · {rec.origin}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-tape">{rec.confidence}%</span>
                      <span className="min-w-[44px] rounded-lg bg-tape px-2.5 py-1 text-center font-mono text-sm font-extrabold text-ink">
                        {rec.recommendedSize}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-white/60">
                Indian Ethnic Kurtas
              </p>
              <div className="mt-3 space-y-2.5">
                {liveKurta.map((rec) => (
                  <div
                    key={rec.brandSlug}
                    className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold">{rec.brandName}</p>
                      <p className="text-[11px] text-white/60">{rec.origin}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-tape">{rec.confidence}%</span>
                      <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-ink">
                        {rec.recommendedSize}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/checker"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-tape py-3.5 text-sm font-extrabold text-ink transition hover:brightness-95"
              >
                See all 28 world brands <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

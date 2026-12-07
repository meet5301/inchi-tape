"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BarChart3,
  ExternalLink,
  Plus,
  Sparkles,
  Table2,
  Trash2,
} from "lucide-react";
import { ChartRow, FitPreference } from "@/lib/sizing";

const INITIAL_CHART: ChartRow[] = [
  { size: "S", chest: 38.5, shoulder: 16.9, waist: 34 },
  { size: "M", chest: 40.5, shoulder: 17.6, waist: 36 },
  { size: "L", chest: 42.5, shoulder: 18.3, waist: 38 },
  { size: "XL", chest: 44.5, shoulder: 19.0, waist: 40 },
];

export default function DashboardClient() {
  const [tab, setTab] = useState<"charts" | "analytics">("charts");
  const [chartRows, setChartRows] = useState<ChartRow[]>(INITIAL_CHART);
  const [testChest, setTestChest] = useState(38);
  const [testFit, setTestFit] = useState<FitPreference>("regular");

  const testRecommendation = useMemo(() => {
    const ease = testFit === "slim" ? 1.5 : testFit === "regular" ? 2.8 : 4.2;
    const targetChest = testChest + ease;
    const scored = chartRows
      .map((row) => ({
        row,
        diff: Math.abs((row.chest ?? 40) - targetChest),
      }))
      .sort((a, b) => a.diff - b.diff);
    const best = scored[0];
    if (!best) return null;
    const confidence = Math.max(45, Math.min(98, Math.round(98 - best.diff * 9)));
    return { size: best.row.size, confidence, chest: best.row.chest };
  }, [chartRows, testChest, testFit]);

  const updateRow = (idx: number, field: keyof ChartRow, val: string) => {
    setChartRows((prev) =>
      prev.map((r, i) =>
        i === idx
          ? {
              ...r,
              [field]: field === "size" ? val : Number(val) || 0,
            }
          : r
      )
    );
  };

  const addSizeRow = () => {
    setChartRows((prev) => [
      ...prev,
      { size: "XXL", chest: 46.5, shoulder: 19.7, waist: 42 },
    ]);
  };

  const removeRow = (idx: number) => {
    if (chartRows.length <= 1) return;
    setChartRows((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Nav />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tape px-3.5 py-1 font-mono text-xs font-extrabold">
              CUSTOM SIZE CHART STUDIO
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Test any brand&apos;s garment chart.
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
              Enter custom garment chest, shoulder &amp; waist specs and test any body size
              live in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/widget?brand=snitch&category=shirt"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-bold hover:border-ink"
            >
              Open Live Widget <ExternalLink size={13} />
            </Link>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-bold text-white"
            >
              ROI &amp; Embed Docs
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-b border-neutral-200 pb-4">
          {[
            { id: "charts", label: "Custom Chart Scorer", icon: <Table2 size={15} /> },
            { id: "analytics", label: "Fit Impact Benchmarks", icon: <BarChart3 size={15} /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                tab === t.id
                  ? "bg-ink text-white"
                  : "border border-neutral-200 bg-white text-neutral-600 hover:border-ink"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {tab === "charts" && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold">Garment Spec Chart (Inches)</h2>
                  <p className="text-xs text-neutral-500">
                    Paste or edit any store&apos;s size chart to verify which tag fits best.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addSizeRow}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tape px-4 py-2 text-xs font-extrabold text-ink"
                >
                  <Plus size={14} /> Add Size Row
                </button>
              </div>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 font-mono text-xs uppercase text-neutral-500">
                      <th className="py-2.5 pr-3">Size</th>
                      <th className="py-2.5 px-2">Chest (in)</th>
                      <th className="py-2.5 px-2">Shoulder (in)</th>
                      <th className="py-2.5 px-2">Waist (in)</th>
                      <th className="py-2.5 pl-2 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chartRows.map((row, idx) => (
                      <tr key={idx} className="border-b border-neutral-100">
                        <td className="py-2.5 pr-3">
                          <input
                            value={row.size}
                            onChange={(e) => updateRow(idx, "size", e.target.value)}
                            className="w-20 rounded-lg border border-neutral-200 bg-paper px-2.5 py-1.5 font-mono font-bold"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="number"
                            step={0.5}
                            value={row.chest ?? ""}
                            onChange={(e) => updateRow(idx, "chest", e.target.value)}
                            className="w-24 rounded-lg border border-neutral-200 bg-paper px-2.5 py-1.5 font-mono font-bold"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="number"
                            step={0.1}
                            value={row.shoulder ?? ""}
                            onChange={(e) => updateRow(idx, "shoulder", e.target.value)}
                            className="w-24 rounded-lg border border-neutral-200 bg-paper px-2.5 py-1.5 font-mono font-bold"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <input
                            type="number"
                            step={0.5}
                            value={row.waist ?? ""}
                            onChange={(e) => updateRow(idx, "waist", e.target.value)}
                            className="w-24 rounded-lg border border-neutral-200 bg-paper px-2.5 py-1.5 font-mono font-bold"
                          />
                        </td>
                        <td className="py-2.5 pl-2 text-right">
                          <button
                            type="button"
                            onClick={() => removeRow(idx)}
                            className="rounded-lg p-1.5 text-neutral-400 hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Remove row"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-[2rem] bg-ink p-6 text-white shadow-soft lg:col-span-4">
              <p className="font-mono text-xs font-bold tracking-widest text-tape">
                LIVE CHART TESTER
              </p>
              <h3 className="mt-2 text-xl font-extrabold">Test a Shopper Body</h3>

              <div className="mt-5 space-y-4">
                <label className="block text-xs font-bold text-white/70">
                  Shopper Chest (inches):{" "}
                  <span className="font-mono text-white">{testChest}″</span>
                  <input
                    type="range"
                    min={32}
                    max={48}
                    step={0.5}
                    value={testChest}
                    onChange={(e) => setTestChest(Number(e.target.value))}
                    className="mt-2 w-full accent-tape"
                  />
                </label>

                <label className="block text-xs font-bold text-white/70">
                  Fit Preference
                  <select
                    value={testFit}
                    onChange={(e) => setTestFit(e.target.value as FitPreference)}
                    className="mt-1.5 w-full rounded-xl bg-white/10 px-3 py-2.5 text-sm font-bold text-white outline-none"
                  >
                    <option value="slim" className="text-ink">
                      Slim
                    </option>
                    <option value="regular" className="text-ink">
                      Regular
                    </option>
                    <option value="relaxed" className="text-ink">
                      Relaxed
                    </option>
                  </select>
                </label>
              </div>

              {testRecommendation && (
                <div className="mt-6 rounded-2xl bg-white/10 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-white/60">
                        Recommended Tag
                      </p>
                      <p className="mt-1 font-mono text-4xl font-bold text-tape">
                        {testRecommendation.size}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-tape px-3 py-1 font-mono text-xs font-extrabold text-ink">
                      <Sparkles size={12} /> {testRecommendation.confidence}%
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-white/70">
                    Matches garment chest {testRecommendation.chest}″ (
                    {((testRecommendation.chest ?? testChest) - testChest).toFixed(1)}″ ease).
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "analytics" && (
          <div className="mt-8 space-y-6">
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  label: "India Fashion Return Rate",
                  value: "30–40%",
                  note: "Highest across e-commerce categories",
                },
                {
                  label: "Size & Fit Return Share",
                  value: "50–70%",
                  note: "Driven by inconsistent brand sizing",
                },
                {
                  label: "Target Return Reduction",
                  value: "~35%",
                  note: "With verified chart matching",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 font-mono text-4xl font-bold">{stat.value}</p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
              <h2 className="text-xl font-extrabold">Typical Indian Shopper Size Distribution</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Illustrative demand curve across standard S–XXL apparel runs.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  { size: "S", pct: 19 },
                  { size: "M", pct: 39 },
                  { size: "L", pct: 28 },
                  { size: "XL", pct: 11 },
                  { size: "XXL", pct: 3 },
                ].map((bar) => (
                  <div key={bar.size} className="flex items-center gap-4">
                    <span className="w-10 font-mono text-sm font-bold">{bar.size}</span>
                    <div className="h-4 flex-1 overflow-hidden rounded-full bg-paper">
                      <div
                        className="h-full rounded-full bg-tape"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="w-14 text-right font-mono text-xs font-bold text-neutral-600">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}

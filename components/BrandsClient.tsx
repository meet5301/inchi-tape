"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Copy,
  IndianRupee,
  Ruler,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import { recommendForBrand, SizeRecommendation } from "@/lib/sizing";
import { getActiveProfile } from "@/lib/storage";

const EMBED_SNIPPET = `<!-- 1. Add Inchi Tape static widget script on your Product Page -->
<script src="/widget.js" defer></script>

<!-- 2. Place widget trigger above your size selector -->
<div
  data-inchi-widget
  data-brand="snitch"
  data-category="shirt"
></div>`;

function formatINR(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export default function BrandsClient() {
  const [monthlyOrders, setMonthlyOrders] = useState(12000);
  const [aov, setAov] = useState(1499);
  const [returnRate, setReturnRate] = useState(32);
  const [logisticsCost, setLogisticsCost] = useState(150);

  const [widgetOpen, setWidgetOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [demoChest, setDemoChest] = useState(38);
  const [demoFit, setDemoFit] = useState<"slim" | "regular" | "relaxed">("regular");
  const [demoRec, setDemoRec] = useState<SizeRecommendation | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const active = getActiveProfile();
    if (active?.measurements?.chest) {
      setDemoChest(active.measurements.chest);
      setDemoFit(active.fit);
    }
  }, []);

  const roi = useMemo(() => {
    const totalReturns = monthlyOrders * (returnRate / 100);
    const sizeDrivenReturns = totalReturns * 0.6;
    const returnsPreventedMonthly = Math.round(sizeDrivenReturns * 0.35);
    const monthlyLogisticsSaved = returnsPreventedMonthly * logisticsCost;
    const monthlyMarginRecovered = returnsPreventedMonthly * (aov * 0.18);
    const totalMonthlySavings = monthlyLogisticsSaved + monthlyMarginRecovered;
    return {
      totalReturns: Math.round(totalReturns),
      returnsPreventedMonthly,
      monthlySavings: totalMonthlySavings,
      annualSavings: totalMonthlySavings * 12,
    };
  }, [monthlyOrders, aov, returnRate, logisticsCost]);

  const runDemoWidget = () => {
    const rec = recommendForBrand(
      "snitch",
      "shirt",
      { chest: demoChest, waist: 32, shoulder: 17.5 },
      demoFit
    );
    setDemoRec(rec);
    if (rec) setSelectedSize(rec.recommendedSize);
    setWidgetOpen(true);
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(EMBED_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Nav />

      <section className="mx-auto max-w-7xl px-5 pb-14 pt-12 md:px-10 md:pt-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-tape px-4 py-1.5 font-mono text-xs font-extrabold tracking-wider">
            INCHI TAPE FOR BRANDS &amp; D2C
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-7xl">
            Better fit.
            <br />
            Fewer COD returns.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            Indian fashion brands lose 30–40% of shipped orders to returns—mostly because shoppers
            bracket-buy two or three sizes. Drop Inchi Tape&apos;s zero-backend widget onto your
            product pages and turn size uncertainty into checkout confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#simulator"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-4 text-sm font-bold text-white transition hover:bg-neutral-800"
            >
              Try live PDP widget <ArrowUpRight size={17} />
            </a>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold transition hover:border-ink"
            >
              Open Chart Studio
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: <TrendingDown size={20} />,
              title: "Stop bracket-buying",
              desc: "Customers stop ordering M + L just to return one. Protect gross margin and reduce reverse pickup waste.",
            },
            {
              icon: <Code2 size={20} />,
              title: "100% static JS widget",
              desc: "Runs directly in the shopper's browser with zero server latency or heavy infrastructure.",
            },
            {
              icon: <ShieldCheck size={20} />,
              title: "Zero-PII architecture",
              desc: "Your storefront receives only the recommended size label (e.g. 'L · 94% match')—never raw body data.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-tape">
                {c.icon}
              </span>
              <h3 className="mt-6 text-xl font-extrabold">{c.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section className="border-y border-neutral-200 bg-[#F2F0E9] py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
                RETURN-SAVINGS ROI CALCULATOR
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                How much are size returns costing your brand?
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Model your monthly apparel volume using Indian reverse-logistics benchmarks (60%
                fit-related return share, 35% reduction via verified size recommendations).
              </p>

              <div className="mt-8 space-y-5 rounded-3xl border border-neutral-200 bg-white p-6">
                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Monthly Orders</span>
                    <span className="font-mono">{monthlyOrders.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={100000}
                    step={1000}
                    value={monthlyOrders}
                    onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                    className="mt-2 w-full accent-ink"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Average Order Value (AOV)</span>
                    <span className="font-mono">₹{aov.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={6000}
                    step={100}
                    value={aov}
                    onChange={(e) => setAov(Number(e.target.value))}
                    className="mt-2 w-full accent-ink"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Current Return Rate</span>
                    <span className="font-mono">{returnRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={55}
                    step={1}
                    value={returnRate}
                    onChange={(e) => setReturnRate(Number(e.target.value))}
                    className="mt-2 w-full accent-ink"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Reverse Logistics + QC Cost / Return</span>
                    <span className="font-mono">₹{logisticsCost}</span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={350}
                    step={10}
                    value={logisticsCost}
                    onChange={(e) => setLogisticsCost(Number(e.target.value))}
                    className="mt-2 w-full accent-ink"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-ink p-8 text-white shadow-soft md:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-[.18em] text-tape">
                    ESTIMATED ANNUAL IMPACT
                  </span>
                  <IndianRupee className="text-tape" size={20} />
                </div>

                <p className="mt-4 font-mono text-5xl font-bold text-tape md:text-6xl">
                  {formatINR(roi.annualSavings)}
                </p>
                <p className="mt-2 text-sm text-white/65">
                  Estimated annual logistics &amp; margin savings
                </p>

                <div className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/60">Returns prevented / mo</p>
                    <p className="mt-1 font-mono text-2xl font-bold">
                      {roi.returnsPreventedMonthly.toLocaleString("en-IN")} orders
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/60">Monthly cashflow saved</p>
                    <p className="mt-1 font-mono text-2xl font-bold">
                      {formatINR(roi.monthlySavings)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE PDP WIDGET SIMULATOR + CODE SNIPPET */}
      <section id="simulator" className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
            INTERACTIVE STOREFRONT PREVIEW
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
            See how the widget lives inside your Product Page.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-soft md:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4 text-xs text-neutral-400">
              <span className="font-mono">DEMO STOREFRONT · SNITCH LINEN SHIRT</span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
                Widget Active
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-5">
              <div className="flex flex-col items-center justify-center rounded-2xl bg-sand p-6 text-center sm:col-span-2">
                <div className="grid h-24 w-24 place-items-center rounded-2xl bg-white shadow-sm">
                  <BarChart3 size={34} className="text-ink" />
                </div>
                <p className="mt-4 text-xs font-bold text-neutral-600">
                  Slim-Fit Linen Overshirt
                </p>
                <p className="mt-1 font-mono text-sm font-extrabold">₹1,599</p>
              </div>

              <div className="sm:col-span-3">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Snitch · Men&apos;s Shirts
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">Ivory Textured Linen Shirt</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  100% breathable cotton-linen weave · Minimal stretch
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Select Size
                  </span>
                  <button
                    type="button"
                    onClick={runDemoWidget}
                    className="inline-flex items-center gap-1.5 rounded-full bg-tape px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-sm transition hover:brightness-95"
                  >
                    <Ruler size={13} /> Find my size with Inchi Tape
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["S", "M", "L", "XL", "XXL"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`h-11 min-w-[48px] rounded-xl border px-3 font-mono text-sm font-bold transition ${
                        selectedSize === sz
                          ? "border-ink bg-ink text-tape"
                          : "border-neutral-200 bg-paper text-ink hover:border-ink"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                {widgetOpen && demoRec && (
                  <div className="mt-5 rounded-2xl border border-ink/20 bg-paper p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">
                        <Sparkles size={14} /> Inchi Tape recommends{" "}
                        <span className="rounded bg-tape px-1.5 py-0.5 font-mono">
                          {demoRec.recommendedSize}
                        </span>
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-700">
                        {demoRec.confidence}% match
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <label className="font-bold text-neutral-600">
                        Your Chest (in)
                        <input
                          type="number"
                          value={demoChest}
                          min={30}
                          max={52}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setDemoChest(val);
                            const next = recommendForBrand(
                              "snitch",
                              "shirt",
                              { chest: val, waist: 32, shoulder: 17.5 },
                              demoFit
                            );
                            setDemoRec(next);
                            if (next) setSelectedSize(next.recommendedSize);
                          }}
                          className="mt-1 w-full rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 font-mono font-bold text-ink"
                        />
                      </label>
                      <label className="font-bold text-neutral-600">
                        Fit Preference
                        <select
                          value={demoFit}
                          onChange={(e) => {
                            const nextFit = e.target.value as "slim" | "regular" | "relaxed";
                            setDemoFit(nextFit);
                            const next = recommendForBrand(
                              "snitch",
                              "shirt",
                              { chest: demoChest, waist: 32, shoulder: 17.5 },
                              nextFit
                            );
                            setDemoRec(next);
                            if (next) setSelectedSize(next.recommendedSize);
                          }}
                          className="mt-1 w-full rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 font-bold text-ink"
                        >
                          <option value="slim">Slim</option>
                          <option value="regular">Regular</option>
                          <option value="relaxed">Relaxed</option>
                        </select>
                      </label>
                    </div>

                    <p className="mt-2.5 text-[11px] leading-4 text-neutral-600">
                      {demoRec.reason}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  className="mt-5 w-full rounded-full bg-ink py-3 text-sm font-bold text-white"
                >
                  Add Size {selectedSize} to Bag
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[2rem] bg-ink p-6 text-white md:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-widest text-tape">
                  STATIC WIDGET EMBED
                </span>
                <button
                  type="button"
                  onClick={copySnippet}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
                >
                  {copied ? <Check size={13} className="text-tape" /> : <Copy size={13} />}
                  {copied ? "Copied!" : "Copy snippet"}
                </button>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/40 p-4 font-mono text-xs leading-6 text-white/85">
                <code>{EMBED_SNIPPET}</code>
              </pre>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-5 text-white/75">
              <p>
                <strong className="text-white">Zero-server embed:</strong> Served directly as static{" "}
                <code className="text-tape">/widget.js</code> + <code className="text-tape">/widget</code>.
              </p>
              <Link
                href="/widget?brand=snitch&category=shirt"
                target="_blank"
                className="inline-flex items-center gap-1.5 font-bold text-tape underline"
              >
                Open standalone widget modal <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

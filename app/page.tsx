import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LiveBrandTranslator from "@/components/LiveBrandTranslator";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import type { Metadata } from "next";
import {
  buildFaqSchema,
  buildHowToSchema,
  buildPageMetadata,
  buildWebAppSchema,
} from "@/lib/seo";
import {
  ArrowUpRight,
  Check,
  Lock,
  MoveRight,
  PackageCheck,
  RefreshCw,
  Ruler,
  Shirt,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Users,
} from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Inchi Tape — Universal Clothing Size Profile & Size Chart Converter India",
  description:
    "Measure once, shop every brand with confidence. Inchi Tape decodes your exact clothing size across 28 Indian & global brands—Zara, H&M, Nike, Uniqlo, Snitch, Bewakoof, Fabindia, Manyavar & Biba—100% free in your browser.",
  path: "/",
  keywords: [
    "Inchi Tape size converter",
    "universal clothing size profile India",
    "clothing size translator",
    "brand size comparison India",
    "kurta size chart India",
  ],
});

const BRAND_STRIP: Array<{ label: string; slug: string }> = [
  { label: "ZARA", slug: "zara" },
  { label: "H&M", slug: "hm" },
  { label: "NIKE", slug: "nike" },
  { label: "ADIDAS", slug: "adidas" },
  { label: "RALPH LAUREN", slug: "ralph-lauren" },
  { label: "MARKS & SPENCER", slug: "marks-spencer" },
  { label: "UNIQLO", slug: "uniqlo" },
  { label: "MANGO", slug: "mango" },
  { label: "LEVI'S", slug: "levis" },
  { label: "SNITCH", slug: "snitch" },
  { label: "FABINDIA", slug: "fabindia" },
  { label: "MANYAVAR", slug: "manyavar" },
  { label: "ALLEN SOLLY", slug: "allen-solly" },
  { label: "BIBA", slug: "biba" },
];

const PAIN_STATS = [
  {
    stat: "30–40%",
    label: "Fashion e-commerce return rate in India — the highest across all retail categories.",
  },
  {
    stat: "50–70%",
    label: "Of apparel returns happen purely because of inconsistent sizing & poor fit.",
  },
  {
    stat: "3 → 1",
    label: "Shoppers order 3 sizes of the same shirt, keep 1, and return the other 2.",
  },
];

const FAQS: Array<[string, string]> = [
  [
    "Why am I a Medium at Zara, Small at Bewakoof, and Large in another brand?",
    "Brands grade garments using completely different blocks—European slim cuts, relaxed Indian D2C boxy cuts, or non-stretch ethnic weaves. A tag letter like 'M' has no universal standard in India. Inchi Tape ignores the label letter and matches your actual inches against each brand's true garment chart.",
  ],
  [
    "Do I need to create an account or log in?",
    "No. Never. Inchi Tape runs 100% inside your browser with zero sign-up, zero login, and zero backend database. Your measurements stay strictly on your own device.",
  ],
  [
    "Can I save multiple measurement presets?",
    "Yes! You can store multiple fit presets locally in your browser—with separate measurements, Indian ethnic kurta fits, and slim/regular/relaxed preferences—without entering any personal name.",
  ],
  [
    "How do Indian D2C brands and Shopify stores integrate Inchi Tape?",
    "Brands drop a lightweight static widget script onto their Product Detail Page and configure their garment spec charts. No heavy 3D body scans or servers needed—shoppers get instant recommendations.",
  ],
  [
    "Does it support both Inches and CM, plus Indian Kurtas?",
    "Yes. Toggle freely between Inches and Centimeters, and match across Western wear (T-shirts, Shirts, Jeans) as well as Indian ethnic wear (Fabindia & Manyavar Kurtas).",
  ],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd
        data={[
          buildWebAppSchema("/"),
          buildHowToSchema(),
          buildFaqSchema(FAQS),
        ]}
      />
      <Nav />

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-2 md:px-10 md:pt-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-extrabold tracking-wide shadow-sm">
            <span className="h-2 w-2 rounded-full bg-tape" />
            INDIA&apos;S UNIVERSAL CLOTHING SIZE PROFILE
          </div>

          <h1 className="max-w-xl text-5xl font-extrabold leading-[1.03] tracking-[-0.045em] md:text-7xl">
            One body.
            <br />
            <span className="relative inline-block">
              Every brand decoded.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 360 14"
                aria-hidden="true"
              >
                <path
                  d="M4 9 Q180 0 356 8"
                  stroke="#F5C518"
                  strokeWidth="7"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-8 text-neutral-600">
            Medium at Zara is tight. Medium at H&amp;M fits okay. Medium at another brand fits
            your entire family. Enter your measurements{" "}
            <strong className="text-ink">once</strong>—get your exact size across every Indian &amp;
            global fashion brand automatically.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/profile"
              className="inline-flex items-center gap-2.5 rounded-full bg-tape px-6 py-4 text-sm font-extrabold text-ink shadow-sm transition hover:brightness-95"
            >
              Create my size profile <ArrowUpRight size={18} />
            </Link>
            <Link
              href="/checker"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-4 text-sm font-bold transition hover:border-ink"
            >
              Compare brands now
            </Link>
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 rounded-full px-4 py-4 text-sm font-bold text-neutral-600 hover:text-ink"
            >
              For fashion brands →
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-neutral-500">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#E9B7A0", "#C5D2BA", "#D9C2DF", "#F5C518"].map((c) => (
                  <span
                    key={c}
                    style={{ background: c }}
                    className="h-8 w-8 rounded-full border-2 border-paper"
                  />
                ))}
              </div>
              <span>
                <b className="text-ink">Made for Indian proportions</b>
                <br />
                Western + Ethnic Kurtas
              </span>
            </div>
            <div className="h-8 w-px bg-neutral-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-600">
              <Lock size={15} className="text-ink" />
              Private by design · Zero raw data shared
            </div>
          </div>
        </div>

        {/* Hero Visual Fit Card */}
        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -right-2 top-8 h-64 w-64 rounded-full bg-tape/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/80 bg-sand p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold tracking-[.16em] text-neutral-700">
                UNIVERSAL FIT PASSPORT
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-bold">
                ID #IN-01
              </span>
            </div>

            <div className="relative my-5 flex h-[320px] items-center justify-center">
              <svg viewBox="0 0 340 360" className="h-full max-w-full">
                <path
                  d="M115 55 Q170 25 225 55 L260 105 225 130 220 300 120 300 115 130 80 105Z"
                  fill="#F5C518"
                  stroke="#20211E"
                  strokeWidth="3"
                />
                <path
                  d="M115 55 Q170 95 225 55 M120 300 L105 345 M220 300 L235 345"
                  stroke="#20211E"
                  strokeWidth="3"
                  fill="none"
                />
                <path
                  d="M72 108 Q170 130 268 108 M92 170 Q170 190 248 170 M105 245 Q170 260 235 245"
                  stroke="#20211E"
                  strokeDasharray="5 5"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="170" cy="105" r="5" fill="#20211E" />
                <circle cx="170" cy="170" r="5" fill="#20211E" />
                <circle cx="170" cy="245" r="5" fill="#20211E" />
              </svg>

              <div className="absolute left-0 top-[24%] rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold shadow-soft">
                Chest <b className="ml-2 font-mono">38″</b>
              </div>
              <div className="absolute right-0 top-[30%] rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold shadow-soft">
                Shoulder <b className="ml-2 font-mono">17.5″</b>
              </div>
              <div className="absolute right-1 top-[56%] rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold shadow-soft">
                Waist <b className="ml-2 font-mono">32″</b>
              </div>
              <div className="absolute bottom-[16%] left-0 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold shadow-soft">
                Fit <b className="ml-2 font-mono">Regular</b>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-ink p-4 text-white">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-white/55">ZARA</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-tape">L</p>
                <p className="text-[10px] text-white/70">EU Slim</p>
              </div>
              <div className="border-x border-white/15 px-3">
                <p className="text-[10px] font-bold tracking-wider text-white/55">H&amp;M</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-tape">M</p>
                <p className="text-[10px] text-white/70">96% match</p>
              </div>
              <div className="pl-2">
                <p className="text-[10px] font-bold tracking-wider text-white/55">BEWAKOOF</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-tape">S</p>
                <p className="text-[10px] text-white/70">Boxy cut</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft sm:block">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-tape">
                <Sparkles size={19} />
              </span>
              <div>
                <p className="text-xs text-neutral-500">Bracket ordering</p>
                <p className="font-extrabold">Eliminated.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND TICKER */}
      <section className="tape-ticks border-y border-neutral-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="mb-5 text-center font-mono text-xs font-bold tracking-[.22em] text-neutral-400">
            ONE PROFILE · CALIBRATED ACROSS 28 GLOBAL &amp; INDIAN BRANDS (IN · US · UK · EU · JP)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-lg font-extrabold tracking-tight text-neutral-400 md:text-xl">
            {BRAND_STRIP.map((b) => (
              <Link
                key={b.slug}
                href={`/size-chart/${b.slug}`}
                className="transition hover:text-ink"
              >
                {b.label}
              </Link>
            ))}
          </div>
          <p className="mt-5 text-center text-xs font-semibold text-neutral-500">
            <Link href="/size-chart" className="underline decoration-tape decoration-2 underline-offset-4 hover:text-ink">
              View all 28 brand size charts in inches &amp; cm →
            </Link>
          </p>
        </div>
      </section>

      {/* LIVE INTERACTIVE TRANSLATOR */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <LiveBrandTranslator />
      </section>

      {/* PROBLEM REALITY IN INDIA */}
      <section className="border-y border-neutral-200 bg-[#F2F0E9] py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
              THE INDIAN SIZING SCAM
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
              My height hasn&apos;t changed in 5 years. Why am I M, L, and XL at the same time?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PAIN_STATS.map((item) => (
              <div
                key={item.stat}
                className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm"
              >
                <p className="font-mono text-4xl font-bold text-ink md:text-5xl">
                  {item.stat}
                </p>
                <p className="mt-4 text-sm leading-6 text-neutral-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
              HOW IT WORKS
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
              Three steps to never guessing a size chart again.
            </h2>
          </div>
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white"
          >
            Start in 60 seconds <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Measure once (or estimate)",
              desc: "Enter your chest, waist, shoulders, and height—or use our Quick Estimator with height, weight, and build.",
              icon: <Ruler size={20} />,
            },
            {
              n: "02",
              title: "We map brand garment blocks",
              desc: "Every brand cuts differently. We factor in slim EU blocks, boxy D2C tees, non-stretch handloom kurtas, and your preferred ease.",
              icon: <Shirt size={20} />,
            },
            {
              n: "03",
              title: "Buy one size with confidence",
              desc: "See your exact recommended size, zone-by-zone fit breakdown (chest, shoulder, waist), and confidence score before checkout.",
              icon: <PackageCheck size={20} />,
            },
          ].map((x) => (
            <article
              key={x.n}
              className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm transition hover:border-ink/40"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-tape">
                  {x.icon}
                </span>
                <span className="font-mono text-sm font-bold text-neutral-400">
                  {x.n}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-extrabold">{x.title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-600">{x.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SHOPPERS VS BRANDS */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 md:px-10">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <p className="font-mono text-xs font-bold tracking-[.2em] text-tape">
              FOR SHOPPERS
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Your body. Your fit rules.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/65">
              Stop doing mental math on confusing size charts or waiting 7 days for size-exchange
              pickups.
            </p>
            <ul className="mt-6 space-y-3.5 text-sm text-white/85">
              {[
                {
                  icon: <Users size={17} className="text-tape shrink-0" />,
                  text: "Save family profiles (Me, Partner, Parents, Kids)",
                },
                {
                  icon: <RefreshCw size={17} className="text-tape shrink-0" />,
                  text: "Switch effortlessly between Slim, Regular & Relaxed fit",
                },
                {
                  icon: <ShieldCheck size={17} className="text-tape shrink-0" />,
                  text: "DPDP-compliant privacy—export or delete anytime",
                },
              ].map((item) => (
                <li className="flex items-center gap-3" key={item.text}>
                  {item.icon}
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/profile"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink"
            >
              Build my profile <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="rounded-3xl border border-tape/30 bg-white/5 p-8">
            <p className="font-mono text-xs font-bold tracking-[.2em] text-tape">
              FOR FASHION BRANDS &amp; D2C
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Slash size returns. Boost conversion.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Reverse logistics on a returned COD apparel order in India burns ₹120–₹220 per unit.
              Embed Inchi Tape on your Product Detail Pages in minutes.
            </p>
            <ul className="mt-6 space-y-3.5 text-sm text-white/85">
              {[
                {
                  icon: <TrendingDown size={17} className="text-tape shrink-0" />,
                  text: "Cut bracket-buying & size-exchange reverse logistics",
                },
                {
                  icon: <Check size={17} className="text-tape shrink-0" />,
                  text: "1-line JS widget for Shopify, WooCommerce & headless stores",
                },
                {
                  icon: <Lock size={17} className="text-tape shrink-0" />,
                  text: "Zero PII risk—only the size recommendation returns to your PDP",
                },
              ].map((item) => (
                <li className="flex items-center gap-3" key={item.text}>
                  {item.icon}
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/brands"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-tape px-5 py-3 text-sm font-extrabold text-ink"
            >
              Calculate ROI &amp; test widget <MoveRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQS & CTA */}
      <section id="faq" className="mx-auto max-w-4xl px-5 py-20">
        <p className="text-center font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
          GOOD QUESTIONS
        </p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight">FAQs</h2>

        <div className="mt-10 space-y-3">
          {FAQS.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                <span>{q}</span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper font-mono text-lg transition group-open:rotate-45 group-open:bg-tape">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-neutral-600">{a}</p>
            </details>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] bg-tape p-8 text-center md:p-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[.18em] text-ink/70">
            NO MORE RETURNING TWO OUT OF THREE SHIRTS
          </p>
          <h3 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
            Ready to know your real size everywhere?
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink/80">
            Create your free Inchi Tape profile in 60 seconds and check your fit across 28 global
            and Indian brands right now.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:bg-neutral-800"
            >
              Create my profile <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/checker"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition hover:bg-neutral-100"
            >
              Open Size Decoder
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

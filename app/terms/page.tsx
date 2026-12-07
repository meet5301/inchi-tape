import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service — Fit Guidance & Partner Terms",
  description:
    "Terms of Service for Inchi Tape clothing size converter, universal measurement profiles, and fashion brand widget integrations.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <Nav />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
          TERMS &amp; FIT GUIDANCE
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="mt-6 leading-8 text-neutral-600">
          Inchi Tape provides data-driven clothing size recommendations based on the body
          measurements you provide and published or partner-submitted brand garment specifications.
        </p>

        <h2 className="mt-8 text-xl font-extrabold">1. Fit Guidance Disclaimer</h2>
        <p className="mt-3 leading-7 text-neutral-600">
          Recommendations are high-confidence sizing guidance and not a physical fit guarantee.
          Actual garment drape varies by fabric composition, wash shrinkage, manufacturing
          tolerances, and personal styling preferences.
        </p>

        <h2 className="mt-8 text-xl font-extrabold">2. Partner Integrations</h2>
        <p className="mt-3 leading-7 text-neutral-600">
          Participating brands and D2C merchants remain responsible for keeping their garment size
          charts accurate and up to date via the Inchi Tape partner API.
        </p>

        <h2 className="mt-8 text-xl font-extrabold">3. Contact</h2>
        <p className="mt-3 text-neutral-600">
          For legal or merchant partnership inquiries, contact{" "}
          <span className="font-mono font-bold text-ink">support@inchitape.in</span>.
        </p>
      </article>
      <Footer />
    </main>
  );
}

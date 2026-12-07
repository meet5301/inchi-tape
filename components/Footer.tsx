import Link from "next/link";
import { Ruler } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-5 py-12 text-sm text-neutral-600 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-tape">
              <Ruler size={16} />
            </span>
            inchi tape<span className="text-tape">.</span>
          </Link>
          <p className="mt-3 max-w-sm leading-6 text-neutral-500">
            Universal body measurement decoder for Indian &amp; global clothing brands. Runs
            100% locally in your browser with no account or login needed.
          </p>
          <p className="mt-4 font-mono text-xs text-neutral-400">
            28 WORLD &amp; INDIAN BRANDS · ZERO LOGIN · ZERO SERVER STORAGE
          </p>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-ink">
            Shoppers
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/profile" className="hover:text-ink">
                Measurement Studio
              </Link>
            </li>
            <li>
              <Link href="/checker" className="hover:text-ink">
                World Size Decoder
              </Link>
            </li>
            <li>
              <Link href="/size-chart" className="hover:text-ink">
                28 Brand Size Charts
              </Link>
            </li>
            <li>
              <Link href="/#how" className="hover:text-ink">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-ink">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-ink">
            Brands &amp; Legal
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/brands" className="hover:text-ink">
                B2B Fit Widget &amp; ROI
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-ink">
                Chart Builder &amp; Tester
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-ink">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-ink">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-neutral-100 pt-6 text-xs text-neutral-400">
        <span>© 2026 Inchi Tape. Pure browser sizing tool—no sign-up required.</span>
        <span>All calculations happen privately on your device.</span>
      </div>
    </footer>
  );
}

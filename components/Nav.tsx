"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Ruler, SlidersHorizontal, X } from "lucide-react";
import { getActiveProfile } from "@/lib/storage";
import { SizeProfile } from "@/lib/sizing";

const NAV_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/checker", label: "Size Decoder" },
  { href: "/size-chart", label: "Brand Charts" },
  { href: "/brands", label: "For Brands" },
  { href: "/dashboard", label: "Chart Studio" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<SizeProfile | null>(null);

  useEffect(() => {
    const sync = () => setProfile(getActiveProfile());
    sync();
    window.addEventListener("inchi-profile-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("inchi-profile-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-tape shadow-sm">
            <Ruler size={19} strokeWidth={2.3} />
          </span>
          <span>
            inchi tape<span className="text-tape">.</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-ink ${
                  active
                    ? "text-ink underline decoration-tape decoration-2 underline-offset-8"
                    : "text-neutral-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 font-mono text-xs font-bold text-ink transition hover:border-ink"
          >
            <SlidersHorizontal size={13} className="text-neutral-500" />
            <span>
              {profile
                ? `${profile.measurements.chest ?? 38}″ Chest · ${profile.fit}`
                : "38″ Chest · regular"}
            </span>
          </Link>
          <Link
            href="/profile"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-neutral-800"
          >
            My Measurements ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-xl border border-neutral-200 bg-white md:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-bold">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-neutral-700"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-center text-white"
            >
              <SlidersHorizontal size={15} />
              My Measurements ({profile?.measurements.chest ?? 38}″)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

import Link from "next/link";
import { REGIONS } from "@/data/regions";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/sitemap.xml", label: "Sitemap" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#1F2937] bg-[#0B0F19]">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Browse 4XL Brands by Region
        </p>
        <nav
          aria-label="Browse 4XL brands by region"
          className="mt-3 flex flex-wrap gap-2"
        >
          {REGIONS.map((region) => (
            <Link
              key={region.slug}
              href={`/region/${region.slug}`}
              className="rounded-full border border-[#1F2937] bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-[#10B981] hover:text-[#10B981]"
            >
              {region.shortName}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 transition hover:text-[#10B981]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-slate-500">© 2026–2027 XXXXL Size 2027</p>
        </div>
      </div>
    </footer>
  );
}

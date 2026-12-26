"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { BrandSpec } from "@/data/brands";
import { useFitComputation } from "@/hooks/useFitComputation";
import { fuzzyMatch } from "@/lib/fuzzy";
import {
  matchAllBrands,
  targetFromComputation,
  type BrandMatch,
  type MatchStatus,
} from "@/lib/fitMatcher";
import { deciMmToInches } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

type SortKey = "best" | "widest" | "longest" | "az";

const STATUS_COPY: Record<MatchStatus, { label: string; className: string }> = {
  exact: {
    label: "Exact Match",
    className: "border-exact/40 bg-exact/10 text-exact",
  },
  snug: {
    label: "Slightly Snug",
    className: "border-snug/40 bg-snug/10 text-snug",
  },
  roomy: {
    label: "Roomy",
    className: "border-roomy/40 bg-roomy/10 text-roomy",
  },
};

export function RegionBrandGrid({ brands }: { brands: BrandSpec[] }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const finish = () => {
      if (useFitStore.persist.hasHydrated()) {
        setHydrated(true);
      }
    };
    const unsubscribe = useFitStore.persist.onFinishHydration(finish);
    void useFitStore.persist.rehydrate();
    finish();
    return unsubscribe;
  }, []);

  if (!hydrated) {
    return <RegionBrandGridView brands={brands} matches={null} isSaved={false} />;
  }

  return <RegionBrandGridReady brands={brands} />;
}

function RegionBrandGridReady({ brands }: { brands: BrandSpec[] }) {
  const computation = useFitComputation();
  const isSaved = useFitStore((state) => state.isSaved);
  const matches = useMemo(
    () => matchAllBrands(targetFromComputation(computation), brands),
    [brands, computation],
  );

  return (
    <RegionBrandGridView brands={brands} matches={matches} isSaved={isSaved} />
  );
}

function RegionBrandGridView({
  brands,
  matches,
  isSaved,
}: {
  brands: BrandSpec[];
  matches: BrandMatch[] | null;
  isSaved: boolean;
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("best");

  const visible = useMemo(() => {
    const rows: Array<BrandMatch | { brand: BrandSpec }> = (
      matches ?? brands.map((brand) => ({ brand }))
    ).filter((row) =>
      fuzzyMatch(query, [
        row.brand.brandName,
        row.brand.modelName,
        row.brand.tagSize,
        row.brand.fitCut,
      ]),
    );

    return rows.sort((left, right) => {
      if (sortKey === "widest") {
        return right.brand.ptpInches - left.brand.ptpInches;
      }
      if (sortKey === "longest") {
        return right.brand.lengthInches - left.brand.lengthInches;
      }
      if (sortKey === "az" || !matches) {
        return left.brand.brandName.localeCompare(right.brand.brandName);
      }
      const leftScore = "matchScore" in left ? left.matchScore : 0;
      const rightScore = "matchScore" in right ? right.matchScore : 0;
      return rightScore - leftScore;
    });
  }, [brands, matches, query, sortKey]);

  return (
    <section className="rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Brands in this region
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            {matches
              ? isSaved
                ? "Match badges use the baseline saved in this browser."
                : "Match badges use the calculator default baseline until you save a Fit Card."
              : "Loading live match badges from your saved baseline."}{" "}
            Open a brand page for the full overlay.
          </p>
        </div>
        <label className="block w-full lg:max-w-sm">
          <span className="sr-only">Search brands in this region</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search brand, model, or cut"
            className="w-full rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-[#10B981]"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">
          {visible.length} {visible.length === 1 ? "brand" : "brands"} shown
        </p>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          Sort
          <select
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value as SortKey)}
            className="rounded-xl border border-[#1F2937] bg-[#0B0F19] px-3 py-2 text-sm text-white outline-none"
          >
            <option value="best">Best Match</option>
            <option value="widest">Widest Chest</option>
            <option value="longest">Longest Length</option>
            <option value="az">A–Z</option>
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {visible.map((row) => {
          const match = matches
            ? matches.find((item) => item.brand.id === row.brand.id)
            : undefined;
          const status = match ? STATUS_COPY[match.status] : null;
          const widthDelta = match ? deciMmToInches(match.deltaWidth) : null;
          const lengthDelta = match ? deciMmToInches(match.deltaLength) : null;

          return (
            <Link
              key={row.brand.id}
              href={`/brand/${row.brand.slug}`}
              className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] p-4 transition hover:border-[#10B981]/50"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-white">
                    {row.brand.brandName} {row.brand.tagSize}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {row.brand.modelName} · {row.brand.fitCut} cut
                  </p>
                </div>
                {status ? (
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                  >
                    {status.label}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm text-slate-300">
                {row.brand.ptpInches.toFixed(1)}&quot; pit-to-pit ·{" "}
                {row.brand.lengthInches.toFixed(1)}&quot; length
              </p>
              {widthDelta !== null && lengthDelta !== null ? (
                <p className="mt-1 text-xs text-slate-400">
                  Δ Width {widthDelta > 0 ? "+" : ""}
                  {widthDelta.toFixed(1)}&quot; · Δ Length{" "}
                  {lengthDelta > 0 ? "+" : ""}
                  {lengthDelta.toFixed(1)}&quot;
                </p>
              ) : null}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BRAND_REGION_FROM_STORE,
  BRAND_REGIONS,
  STORE_REGION_FROM_BRAND,
  type BrandRegion,
  type BrandSpec,
} from "@/data/brands";
import { REGIONS } from "@/data/regions";
import { useFitComputation } from "@/hooks/useFitComputation";
import {
  communityFitTag,
  findExactTwins,
  isBigFriendly,
  isFallbackNarrow,
  isTallFriendly,
  matchAllBrands,
  targetFromComputation,
  type BrandMatch,
  type MatchStatus,
} from "@/lib/fitMatcher";
import { fuzzyMatch } from "@/lib/fuzzy";
import { FABRIC_LABELS } from "@/lib/constants";
import { formatMeasurement, inchesToDeciMm } from "@/lib/units";
import { mergedVotes, useVoteStore, type VoteKind } from "@/store/useVoteStore";
import { useFitStore } from "@/store/useFitStore";

type MatrixFacet = "all" | "4xb" | "4xt" | "exact";

type MatrixChip = MatrixFacet | BrandRegion;

type SortKey = "best" | "widest" | "longest" | "az";

const CHIPS: { id: MatrixChip; label: string }[] = [
  { id: "all", label: "All" },
  { id: "4xb", label: "4XB / Big" },
  { id: "4xt", label: "4XT / Tall" },
  { id: "exact", label: "Exact Match Only" },
  ...BRAND_REGIONS.map((region) => ({ id: region, label: region })),
];

function isBrandRegionChip(id: MatrixChip): id is BrandRegion {
  return (BRAND_REGIONS as string[]).includes(id);
}

const STATUS_COPY: Record<
  MatchStatus,
  { label: string; className: string }
> = {
  exact: {
    label: "Exact Match",
    className: "border-exact/40 bg-exact/10 text-exact",
  },
  snug: {
    label: "Slightly Snug",
    className: "border-snug/40 bg-snug/10 text-snug",
  },
  roomy: {
    label: "Roomy / Relaxed",
    className: "border-roomy/40 bg-roomy/10 text-roomy",
  },
};

export function BrandMatrix() {
  const unit = useFitStore((state) => state.unit);
  const mode = useFitStore((state) => state.mode);
  const storeRegion = useFitStore((state) => state.region);
  const setRegion = useFitStore((state) => state.setRegion);
  const shoulderWidth = useFitStore((state) => state.shoulderWidth);
  const computation = useFitComputation();
  const extras = useVoteStore((state) => state.extras);
  const vote = useVoteStore((state) => state.vote);
  const selectedBrandId = useFitStore((state) => state.selectedBrandId);
  const setSelectedBrandId = useFitStore((state) => state.setSelectedBrandId);
  const setHoveredBrandId = useFitStore((state) => state.setHoveredBrandId);

  const [query, setQuery] = useState("");
  const [facet, setFacet] = useState<MatrixFacet>("all");
  const [sortKey, setSortKey] = useState<SortKey>("best");
  const regionChip =
    storeRegion === "all" ? null : BRAND_REGION_FROM_STORE[storeRegion];

  const target = targetFromComputation(computation);
  const matches = useMemo(() => matchAllBrands(target), [target]);

  const visible = useMemo(() => {
    const filtered = matches.filter((match) => {
      const brand = match.brand;
      const haystack = [
        brand.brandName,
        brand.modelName,
        brand.region,
        brand.fitCut,
        brand.tagSize,
      ];
      if (!fuzzyMatch(query, haystack)) {
        return false;
      }
      if (facet === "exact" && match.status !== "exact") {
        return false;
      }
      if (facet === "4xb" && !isBigFriendly(brand)) {
        return false;
      }
      if (facet === "4xt" && !isTallFriendly(brand)) {
        return false;
      }
      if (regionChip && brand.region !== regionChip) {
        return false;
      }
      return true;
    });

    return filtered.sort((left, right) => {
      if (sortKey === "widest") {
        return right.brand.ptpInches - left.brand.ptpInches;
      }
      if (sortKey === "longest") {
        return right.brand.lengthInches - left.brand.lengthInches;
      }
      if (sortKey === "az") {
        return left.brand.brandName.localeCompare(right.brand.brandName);
      }
      return right.matchScore - left.matchScore;
    });
  }, [matches, query, facet, regionChip, sortKey]);

  const fallbackBrand = useMemo(() => {
    if (!query.trim()) {
      return null;
    }
    return visible.find((match) => isFallbackNarrow(match)) ?? null;
  }, [query, visible]);

  const twins = fallbackBrand
    ? findExactTwins(fallbackBrand.brand, fallbackBrand.brand.id)
    : [];

  return (
    <section id="brand-matrix" className="frost-card mt-5 scroll-mt-24 rounded-3xl p-4 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Global 4XL 2027 Sizing
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-white">
          Compare 4XL Shirts Against Your Baseline (2027)
        </h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">
          Scores use your live pit-to-pit and length after fit preference,
          fabric ease, and optional first-wash shrinkage.
        </p>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-semibold text-white">
          Browse 4XL Brands by Region (2027)
        </h3>
        <nav
          aria-label="Browse 4XL brands by region"
          className="mt-2 flex flex-wrap gap-2"
        >
          {REGIONS.map((region) => (
            <Link
              key={region.slug}
              href={`/region/${region.slug}`}
              className="rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-exact hover:text-exact"
            >
              {region.shortName}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <h3 className="text-lg font-semibold text-white">
          Live Brand Fit Comparison &amp; Match Scores
        </h3>
        <label className="block w-full lg:max-w-sm">
          <span className="sr-only">Search brands</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search brand, model, region, or cut"
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-exact"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {CHIPS.map((item) => {
          const active = isBrandRegionChip(item.id)
            ? regionChip === item.id
            : item.id === "all"
              ? facet === "all" && regionChip === null
              : facet === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.id === "all") {
                  setFacet("all");
                  setRegion("all");
                  return;
                }
                if (isBrandRegionChip(item.id)) {
                  setRegion(STORE_REGION_FROM_BRAND[item.id]);
                  return;
                }
                setFacet(item.id);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? "border-exact bg-exact text-canvas"
                  : "border-line bg-card text-slate-200 hover:border-slate-500"
              }`}
            >
              {item.label}
            </button>
          );
        })}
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
            className="rounded-xl border border-line bg-card px-3 py-2 text-sm text-white outline-none"
          >
            <option value="best">Best Match</option>
            <option value="widest">Widest Chest</option>
            <option value="longest">Longest Length</option>
            <option value="az">Brand A–Z</option>
          </select>
        </label>
      </div>

      {fallbackBrand ? (
        <div className="mt-4 rounded-2xl border border-snug/40 bg-snug/10 p-4">
          <p className="text-sm font-semibold text-snug">
            Exact Twin Alternatives
          </p>
          <p className="mt-1 text-sm text-slate-200">
            {fallbackBrand.brand.brandName} {fallbackBrand.brand.modelName} runs
            more than {formatMeasurement(inchesToDeciMm(1.5), unit)} narrow versus
            your baseline. These three global shirts sit closest to that
            brand&apos;s measurements.
          </p>
          <div className="mt-3 grid gap-2 md:grid-cols-3">
            {twins.map((twin) => (
              <div
                key={twin.brand.id}
                className="rounded-xl border border-line bg-card p-3"
              >
                <p className="text-sm font-semibold text-white">
                  {twin.brand.brandName}
                </p>
                <p className="text-xs text-slate-400">
                  {twin.brand.modelName} · {twin.brand.tagSize}
                </p>
                <p className="mt-2 text-xs text-slate-300">
                  {twin.distanceMm.toFixed(1)} mm away · {twin.matchScore}% vs
                  searched brand
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-4 hidden overflow-auto rounded-2xl border border-line lg:block lg:max-h-[70vh]">
        <table className="min-w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Live 4XL brand fit comparison against your baseline pit-to-pit,
            length, match score, and community votes
          </caption>
          <thead className="sticky top-0 z-20 bg-card text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th scope="col" className="px-3 py-3">
                Brand
              </th>
              <th scope="col" className="px-3 py-3">
                Cut
              </th>
              <th scope="col" className="px-3 py-3">
                PTP
              </th>
              <th scope="col" className="px-3 py-3">
                Length
              </th>
              <th scope="col" className="px-3 py-3">
                Δ Width
              </th>
              <th scope="col" className="px-3 py-3">
                Δ Length
              </th>
              <th scope="col" className="px-3 py-3">
                Score
              </th>
              <th scope="col" className="px-3 py-3">
                Fit
              </th>
              <th scope="col" className="px-3 py-3">
                Community Pulse
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="sticky top-[41px] z-10 border-y border-exact/40 bg-exact/10">
              <td className="px-3 py-3 font-semibold text-exact" colSpan={2}>
                ★ Your Baseline Shirt
                <span className="mt-1 block text-xs font-normal text-slate-300">
                  {mode === "shirt" ? "Measured plain shirt" : "Body + ease"} ·
                  shoulder {formatMeasurement(shoulderWidth, unit)}
                </span>
              </td>
              <td className="px-3 py-3 font-semibold text-white">
                {formatMeasurement(target.ptp, unit)}
              </td>
              <td className="px-3 py-3 font-semibold text-white">
                {formatMeasurement(target.length, unit)}
              </td>
              <td className="px-3 py-3 text-slate-300">0.0</td>
              <td className="px-3 py-3 text-slate-300">0.0</td>
              <td className="px-3 py-3 text-slate-300">100%</td>
              <td className="px-3 py-3 text-exact">Baseline</td>
              <td className="px-3 py-3 text-slate-400">Locked while scrolling</td>
            </tr>
            {visible.map((match) => (
              <BrandTableRow
                key={match.brand.id}
                match={match}
                unit={unit}
                selected={selectedBrandId === match.brand.id}
                votes={mergedVotes(match.brand.id, extras)}
                onVote={vote}
                onSelect={() => setSelectedBrandId(match.brand.id)}
                onHover={(hovering) =>
                  setHoveredBrandId(hovering ? match.brand.id : null)
                }
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 lg:hidden">
        <article className="rounded-2xl border border-exact/40 bg-exact/10 p-4">
          <p className="text-sm font-semibold text-exact">★ Your Baseline Shirt</p>
          <p className="mt-1 text-xs text-slate-300">
            PTP {formatMeasurement(target.ptp, unit)} · Length{" "}
            {formatMeasurement(target.length, unit)}
          </p>
        </article>
        <div className="flex snap-x gap-3 overflow-x-auto pb-2">
          {visible.map((match) => (
            <BrandMatchCard
              key={match.brand.id}
              match={match}
              unit={unit}
              selected={selectedBrandId === match.brand.id}
              votes={mergedVotes(match.brand.id, extras)}
              onVote={vote}
              onSelect={() => setSelectedBrandId(match.brand.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandTableRow({
  match,
  unit,
  selected,
  votes,
  onVote,
  onSelect,
  onHover,
}: {
  match: BrandMatch;
  unit: "in" | "cm";
  selected: boolean;
  votes: BrandSpec["communityVotes"];
  onVote: (brandId: string, kind: VoteKind) => void;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}) {
  const status = STATUS_COPY[match.status];
  return (
    <tr
      className={`cursor-pointer border-t border-line align-top ${
        selected ? "bg-exact/5" : "hover:bg-white/5"
      }`}
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <td className="px-3 py-3">
        <Link
          href={`/brand/${match.brand.slug}`}
          className="font-semibold text-white hover:text-exact"
          onClick={(event) => event.stopPropagation()}
        >
          {match.brand.brandName}
        </Link>
        <p className="text-xs text-slate-400">
          {match.brand.modelName} · {match.brand.tagSize} · {match.brand.region}
        </p>
        <p className="text-xs text-slate-500">
          {FABRIC_LABELS[match.brand.fabricType]} · shrink{" "}
          {match.brand.shrinkagePct}%
        </p>
      </td>
      <td className="px-3 py-3 text-slate-200">{match.brand.fitCut}</td>
      <td className="px-3 py-3 text-white">
        {formatMeasurement(inchesToDeciMm(match.brand.ptpInches), unit)}
      </td>
      <td className="px-3 py-3 text-white">
        {formatMeasurement(inchesToDeciMm(match.brand.lengthInches), unit)}
      </td>
      <td className="px-3 py-3 text-slate-200">
        {formatDelta(match.deltaWidth, unit)}
      </td>
      <td className="px-3 py-3 text-slate-200">
        {formatDelta(match.deltaLength, unit)}
      </td>
      <td className="px-3 py-3 font-semibold text-white">{match.matchScore}%</td>
      <td className="px-3 py-3">
        <span
          className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${status.className}`}
        >
          {status.label}
        </span>
        <p className="mt-1 text-xs text-slate-400">{communityFitTag(votes)}</p>
        {match.suggestion ? (
          <p className="mt-1 text-xs text-slate-500">{match.suggestion}</p>
        ) : null}
      </td>
      <td className="px-3 py-3">
        <div
          onClick={(event) => event.stopPropagation()}
          onMouseEnter={() => onHover(false)}
        >
          <VoteButtons brandId={match.brand.id} votes={votes} onVote={onVote} />
        </div>
      </td>
    </tr>
  );
}

function BrandMatchCard({
  match,
  unit,
  selected,
  votes,
  onVote,
  onSelect,
}: {
  match: BrandMatch;
  unit: "in" | "cm";
  selected: boolean;
  votes: BrandSpec["communityVotes"];
  onVote: (brandId: string, kind: VoteKind) => void;
  onSelect: () => void;
}) {
  const status = STATUS_COPY[match.status];
  return (
    <article
      className={`min-w-[280px] snap-start rounded-2xl border bg-canvas/50 p-4 ${
        selected ? "border-exact" : "border-line"
      }`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <Link
            href={`/brand/${match.brand.slug}`}
            className="font-semibold text-white hover:text-exact"
            onClick={(event) => event.stopPropagation()}
          >
            {match.brand.brandName}
          </Link>
          <p className="text-xs text-slate-400">
            {match.brand.modelName} · {match.brand.tagSize}
          </p>
        </div>
        <span
          className={`rounded-full border px-2 py-1 text-[11px] font-semibold ${status.className}`}
        >
          {status.label}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-200">
        PTP {formatMeasurement(inchesToDeciMm(match.brand.ptpInches), unit)} ·
        Length {formatMeasurement(inchesToDeciMm(match.brand.lengthInches), unit)}
      </p>
      <p className="mt-1 text-xs text-slate-400">
        Score {match.matchScore}% · {communityFitTag(votes)}
      </p>
      {match.suggestion ? (
        <p className="mt-1 text-xs text-slate-500">{match.suggestion}</p>
      ) : null}
      <div className="mt-3" onClick={(event) => event.stopPropagation()}>
        <VoteButtons brandId={match.brand.id} votes={votes} onVote={onVote} />
      </div>
    </article>
  );
}

function VoteButtons({
  brandId,
  votes,
  onVote,
}: {
  brandId: string;
  votes: BrandSpec["communityVotes"];
  onVote: (brandId: string, kind: VoteKind) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <VoteButton
        label="Runs Small"
        count={votes.small}
        onClick={() => onVote(brandId, "small")}
      />
      <VoteButton
        label="True"
        count={votes.trueToSize}
        onClick={() => onVote(brandId, "trueToSize")}
      />
      <VoteButton
        label="Runs Large"
        count={votes.large}
        onClick={() => onVote(brandId, "large")}
      />
    </div>
  );
}

function VoteButton({
  label,
  count,
  onClick,
}: {
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-line bg-card px-2 py-1 text-[11px] text-slate-200 hover:border-exact/60"
    >
      {label} · {count}
    </button>
  );
}

function formatDelta(value: number, unit: "in" | "cm"): string {
  const formatted = formatMeasurement(Math.abs(value), unit);
  if (value > 0) {
    return `+${formatted}`;
  }
  if (value < 0) {
    return `-${formatted}`;
  }
  return formatted;
}

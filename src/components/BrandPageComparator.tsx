"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShirtOverlay } from "@/components/ShirtOverlay";
import type { BrandSpec } from "@/data/brands";
import { useFitComputation } from "@/hooks/useFitComputation";
import {
  matchBrand,
  targetFromComputation,
  type MatchStatus,
} from "@/lib/fitMatcher";
import { deciMmToInches, formatMeasurement } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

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
    label: "Roomy",
    className: "border-roomy/40 bg-roomy/10 text-roomy",
  },
};

export function BrandPageComparator({ brand }: { brand: BrandSpec }) {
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
    return (
      <div className="rounded-3xl border border-[#1F2937] bg-[#111827] p-5 text-sm text-slate-400">
        Loading your saved baseline…
      </div>
    );
  }

  return <ComparatorReady brand={brand} />;
}

function ComparatorReady({ brand }: { brand: BrandSpec }) {
  const unit = useFitStore((state) => state.unit);
  const setSelectedBrandId = useFitStore((state) => state.setSelectedBrandId);
  const computation = useFitComputation();
  const match = matchBrand(brand, targetFromComputation(computation));
  const status = STATUS_COPY[match.status];

  useEffect(() => {
    setSelectedBrandId(brand.id);
  }, [brand.id, setSelectedBrandId]);

  return (
    <section className="space-y-4">
      <div className="rounded-3xl border border-[#1F2937] bg-[#111827] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Saved baseline comparison
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Your baseline vs {brand.brandName} {brand.tagSize}
            </h2>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-sm font-semibold ${status.className}`}
          >
            {status.label}
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <DeltaStat
            label="Match score"
            value={`${match.matchScore}%`}
          />
          <DeltaStat
            label="Δ Width"
            value={formatSignedDelta(deciMmToInches(match.deltaWidth), unit)}
          />
          <DeltaStat
            label="Δ Length"
            value={formatSignedDelta(deciMmToInches(match.deltaLength), unit)}
          />
        </div>
        <p className="mt-3 text-sm text-slate-400">
          Baseline pit-to-pit{" "}
          {formatMeasurement(computation.equivalentPtp, unit)} · target length{" "}
          {formatMeasurement(computation.targetLength, unit)}
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex rounded-xl bg-exact px-4 py-2.5 text-sm font-semibold text-canvas"
        >
          Test Your Own Shirt
        </Link>
      </div>
      <ShirtOverlay
        overlayId={`brand-overlay-${brand.slug}`}
        lockedBrandId={brand.id}
      />
    </section>
  );
}

function DeltaStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-3 py-3">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

function formatSignedDelta(inches: number, unit: "in" | "cm"): string {
  const value = unit === "in" ? inches : Math.round(inches * 2.54 * 10) / 10;
  const suffix = unit === "in" ? '"' : " cm";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}${suffix}`;
}

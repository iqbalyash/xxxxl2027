"use client";

import { toPng } from "html-to-image";
import { useMemo, useRef, useState } from "react";
import { useFitComputation } from "@/hooks/useFitComputation";
import { FABRIC_LABELS, FIT_PREFERENCE_LABELS } from "@/lib/constants";
import { matchAllBrands, targetFromComputation } from "@/lib/fitMatcher";
import { buildShareUrl } from "@/lib/shareState";
import { regionalEquivalents } from "@/lib/sizeEquivalents";
import {
  deciMmToCm,
  deciMmToInches,
  formatMeasurement,
} from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

export function FitCardModal() {
  const open = useFitStore((state) => state.fitCardOpen);
  const setFitCardOpen = useFitStore((state) => state.setFitCardOpen);
  const mode = useFitStore((state) => state.mode);
  const unit = useFitStore((state) => state.unit);
  const region = useFitStore((state) => state.region);
  const chestOrPtp = useFitStore((state) => state.chestOrPtp);
  const frontLength = useFitStore((state) => state.frontLength);
  const shoulderWidth = useFitStore((state) => state.shoulderWidth);
  const waistBelly = useFitStore((state) => state.waistBelly);
  const fitPreference = useFitStore((state) => state.fitPreference);
  const fabricType = useFitStore((state) => state.fabricType);
  const applyShrinkage = useFitStore((state) => state.applyShrinkage);
  const bodyMeasurements = useFitStore((state) => state.bodyMeasurements);
  const shirtMeasurements = useFitStore((state) => state.shirtMeasurements);
  const resetMeasurements = useFitStore((state) => state.resetMeasurements);
  const computation = useFitComputation();
  const cardRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  const equivalents = regionalEquivalents(deciMmToInches(computation.equivalentPtp));
  const topBrands = useMemo(() => {
    const matches = matchAllBrands(targetFromComputation(computation)).sort(
      (left, right) => right.matchScore - left.matchScore,
    );
    const exact = matches.filter((match) => match.status === "exact");
    if (exact.length >= 3) {
      return exact.slice(0, 3);
    }
    const remainder = matches.filter((match) => match.status !== "exact");
    return [...exact, ...remainder].slice(0, 3);
  }, [computation]);

  if (!open) {
    return null;
  }

  async function downloadPng() {
    if (!cardRef.current) {
      return;
    }
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#0B0F19",
      });
      const link = document.createElement("a");
      link.download = "xxxxlsize2027-fit-card.png";
      link.href = dataUrl;
      link.click();
      setStatus("PNG downloaded");
    } catch {
      setStatus("PNG download failed. Try again.");
    }
  }

  async function copyShareLink() {
    const shareUrl = buildShareUrl({
      mode,
      unit,
      region,
      ptp: unit === "in" ? deciMmToInches(chestOrPtp) : deciMmToCm(chestOrPtp),
      len: unit === "in" ? deciMmToInches(frontLength) : deciMmToCm(frontLength),
      shoulder:
        unit === "in" ? deciMmToInches(shoulderWidth) : deciMmToCm(shoulderWidth),
      waist: unit === "in" ? deciMmToInches(waistBelly) : deciMmToCm(waistBelly),
      fit: fitPreference,
      fabric: fabricType,
      shrink: applyShrinkage,
    });
    try {
      await navigator.clipboard.writeText(shareUrl);
      window.history.replaceState(null, "", shareUrl);
      setStatus("Share link copied");
    } catch {
      window.history.replaceState(null, "", shareUrl);
      setStatus("Share link is in the address bar");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close fit card"
        onClick={() => setFitCardOpen(false)}
      />
      <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-auto rounded-3xl border border-line bg-card p-4 shadow-2xl sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Shareable fit card
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">My Fit Card</h2>
          </div>
          <button
            type="button"
            onClick={() => setFitCardOpen(false)}
            className="rounded-lg border border-line px-3 py-1.5 text-sm text-slate-200"
          >
            Close
          </button>
        </div>

        <div
          ref={cardRef}
          className="mt-4 rounded-3xl border border-line bg-canvas p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-exact">
            XXXXL Size 2027
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-white">My Fit Card</h3>
          <p className="mt-1 text-sm text-slate-400">
            {mode === "shirt" ? "Plain-shirt baseline" : "Body-measure baseline"} ·{" "}
            {FIT_PREFERENCE_LABELS[fitPreference]} · {FABRIC_LABELS[fabricType]}
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <SpecBlock
              title="Body specs"
              rows={[
                ["Chest", dual(bodyMeasurements.chestOrPtp)],
                ["Front length", dual(bodyMeasurements.frontLength)],
                ["Shoulder", dual(bodyMeasurements.shoulderWidth)],
                ["Waist / belly", dual(bodyMeasurements.waistBelly)],
              ]}
            />
            <SpecBlock
              title="Flat-lay specs"
              rows={[
                ["Pit-to-pit", dual(shirtMeasurements.chestOrPtp)],
                ["Front length", dual(shirtMeasurements.frontLength)],
                ["Shoulder", dual(shirtMeasurements.shoulderWidth)],
                ["Waist / belly", dual(shirtMeasurements.waistBelly)],
              ]}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-card p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Regional size equivalents
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              {equivalents.summary}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Target {formatMeasurement(computation.equivalentPtp, "in")} ×{" "}
              {formatMeasurement(computation.targetLength, "in")}
            </p>
          </div>

          <div className="mt-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Top 3 Exact-Match Global Brands
            </p>
            <div className="mt-2 space-y-2">
              {topBrands.map((match, index) => (
                <div
                  key={match.brand.id}
                  className="flex items-center justify-between rounded-xl border border-line bg-card px-3 py-2"
                >
                  <p className="text-sm text-white">
                    {index + 1}. {match.brand.brandName} {match.brand.tagSize}
                  </p>
                  <p className="text-xs text-slate-400">{match.matchScore}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void downloadPng()}
            className="rounded-xl bg-exact px-4 py-2.5 text-sm font-semibold text-canvas"
          >
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => void copyShareLink()}
            className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-white"
          >
            Copy Share Link
          </button>
        </div>
        {status ? <p className="mt-2 text-xs text-slate-400">{status}</p> : null}

        <button
          type="button"
          onClick={resetMeasurements}
          className="mt-3 w-full rounded-xl border border-line px-4 py-2.5 text-sm text-slate-200 hover:border-slate-500"
        >
          Reset saved measurements
        </button>
      </div>
    </div>
  );
}

function SpecBlock({
  title,
  rows,
}: {
  title: string;
  rows: [string, string][];
}) {
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{title}</p>
      <dl className="mt-3 space-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-start justify-between gap-3">
            <dt className="text-slate-400">{label}</dt>
            <dd className="whitespace-nowrap text-right font-medium text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function dual(value: number): string {
  return `${formatMeasurement(value, "in")} · ${formatMeasurement(value, "cm")}`;
}

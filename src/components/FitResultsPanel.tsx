"use client";

import { REGION_CHARTS } from "@/lib/constants";
import type { FitVerdict, SizeFlag } from "@/lib/types";
import { formatMeasurement } from "@/lib/units";
import { useFitComputation } from "@/hooks/useFitComputation";
import { useFitStore } from "@/store/useFitStore";

const VERDICT_COPY: Record<
  FitVerdict,
  { label: string; className: string; detail: string }
> = {
  exact: {
    label: "Exact Match",
    className: "border-exact/40 bg-exact/10 text-exact",
    detail: "Your equivalent pit-to-pit sits within half an inch of this 4XL chart.",
  },
  snug: {
    label: "Slightly Snug",
    className: "border-snug/40 bg-snug/10 text-snug",
    detail: "This 4XL chart is narrower than the pit-to-pit you need.",
  },
  roomy: {
    label: "Roomy",
    className: "border-roomy/40 bg-roomy/10 text-roomy",
    detail: "This 4XL chart is wider than the pit-to-pit you need.",
  },
};

const FLAG_COPY: Record<SizeFlag, string> = {
  "4XT": "4XT (Tall)",
  "4XB": "4XB (Big)",
};

export function FitResultsPanel() {
  const unit = useFitStore((state) => state.unit);
  const mode = useFitStore((state) => state.mode);
  const region = useFitStore((state) => state.region);
  const fitPreference = useFitStore((state) => state.fitPreference);
  const computation = useFitComputation();
  const chart = REGION_CHARTS[region];
  const verdict = VERDICT_COPY[computation.verdict];

  return (
    <section className="frost-card rounded-3xl p-4 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        Live fit result
      </p>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl font-semibold text-white">{chart.sizeLabel}</h3>
          <p className="mt-1 max-w-xl text-sm leading-6 text-slate-400">
            {chart.note}
          </p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-sm font-semibold ${verdict.className}`}
        >
          {verdict.label}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-300">{verdict.detail}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <ResultStat
          label={mode === "body" ? "Equivalent pit-to-pit" : "Shirt pit-to-pit"}
          value={formatMeasurement(computation.equivalentPtp, unit)}
          hint={
            mode === "body"
              ? `(chest ÷ 2) + ease for ${fitPreference} fit`
              : "Taken directly from the flat shirt"
          }
        />
        <ResultStat
          label="Target length"
          value={formatMeasurement(computation.targetLength, unit)}
          hint={
            computation.shrinkageApplied
              ? "Includes 4% first-wash allowance"
              : "Measured front length"
          }
        />
        <ResultStat
          label="Chart pit-to-pit"
          value={formatMeasurement(computation.referencePtp, unit)}
          hint={`${chart.sizeLabel} benchmark`}
        />
        <ResultStat
          label="Ease allowance"
          value={formatMeasurement(computation.easeAllowance, unit)}
          hint="Fit preference adjusted for fabric stretch"
        />
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-canvas/50 p-4">
        <p className="text-sm font-medium text-white">Proportion flags</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {computation.flags.length === 0 ? (
            <span className="rounded-full border border-line px-3 py-1 text-xs text-slate-300">
              Standard 4XL proportions
            </span>
          ) : (
            computation.flags.map((flag) => (
              <span
                key={flag}
                className="rounded-full border border-snug/40 bg-snug/10 px-3 py-1 text-xs font-semibold text-snug"
              >
                {FLAG_COPY[flag]}
              </span>
            ))
          )}
        </div>
        <dl className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-500">
              Length-to-width ratio
            </dt>
            <dd className="mt-1 text-white">
              {computation.lengthToWidthRatio.toFixed(3)} vs standard{" "}
              {computation.standardLengthToWidthRatio.toFixed(3)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-500">
              Waist / chest proportion
            </dt>
            <dd className="mt-1 text-white">
              {computation.waistToChestRatio.toFixed(3)}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function ResultStat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-canvas/50 p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs leading-5 text-slate-400">{hint}</p>
    </div>
  );
}

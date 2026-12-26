"use client";

import { FABRIC_LABELS, FIT_PREFERENCE_LABELS, REGION_CHARTS } from "@/lib/constants";
import { formatMeasurement } from "@/lib/units";
import { useFitComputation } from "@/hooks/useFitComputation";
import { useFitStore } from "@/store/useFitStore";

export function FitCardDrawer() {
  const open = useFitStore((state) => state.fitCardOpen);
  const setFitCardOpen = useFitStore((state) => state.setFitCardOpen);
  const unit = useFitStore((state) => state.unit);
  const mode = useFitStore((state) => state.mode);
  const region = useFitStore((state) => state.region);
  const chestOrPtp = useFitStore((state) => state.chestOrPtp);
  const frontLength = useFitStore((state) => state.frontLength);
  const shoulderWidth = useFitStore((state) => state.shoulderWidth);
  const waistBelly = useFitStore((state) => state.waistBelly);
  const fitPreference = useFitStore((state) => state.fitPreference);
  const fabricType = useFitStore((state) => state.fabricType);
  const applyShrinkage = useFitStore((state) => state.applyShrinkage);
  const isSaved = useFitStore((state) => state.isSaved);
  const savedAt = useFitStore((state) => state.savedAt);
  const resetMeasurements = useFitStore((state) => state.resetMeasurements);
  const computation = useFitComputation();

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55">
      <button
        type="button"
        className="h-full flex-1 cursor-default"
        aria-label="Close fit card"
        onClick={() => setFitCardOpen(false)}
      />
      <aside className="flex h-full w-full max-w-md flex-col border-l border-line bg-card p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Saved locally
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

        <p className="mt-3 text-sm text-slate-400">
          {isSaved
            ? `Auto-saved${savedAt ? ` ${new Date(savedAt).toLocaleString()}` : ""}. No login required.`
            : "Change a measurement to save this card in your browser."}
        </p>

        <dl className="mt-5 space-y-3 text-sm">
          <Row label="Mode" value={mode === "shirt" ? "Plain shirt" : "Body"} />
          <Row label="Region" value={REGION_CHARTS[region].label} />
          <Row
            label={mode === "shirt" ? "Pit-to-pit" : "Chest"}
            value={formatMeasurement(chestOrPtp, unit)}
          />
          <Row label="Front length" value={formatMeasurement(frontLength, unit)} />
          <Row
            label="Shoulder width"
            value={formatMeasurement(shoulderWidth, unit)}
          />
          <Row
            label={mode === "shirt" ? "Waist / belly width" : "Waist / belly"}
            value={formatMeasurement(waistBelly, unit)}
          />
          <Row label="Fit" value={FIT_PREFERENCE_LABELS[fitPreference]} />
          <Row label="Fabric" value={FABRIC_LABELS[fabricType]} />
          <Row
            label="Shrinkage"
            value={applyShrinkage ? "First-wash allowance on" : "Off"}
          />
          <Row
            label="Equivalent PTP"
            value={formatMeasurement(computation.equivalentPtp, unit)}
          />
          <Row
            label="Flags"
            value={
              computation.flags.length > 0
                ? computation.flags.join(", ")
                : "Standard 4XL"
            }
          />
        </dl>

        <button
          type="button"
          onClick={resetMeasurements}
          className="mt-auto rounded-xl border border-line px-4 py-2.5 text-sm text-slate-200 hover:border-slate-500"
        >
          Reset saved measurements
        </button>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-2">
      <dt className="text-slate-400">{label}</dt>
      <dd className="font-medium text-white">{value}</dd>
    </div>
  );
}

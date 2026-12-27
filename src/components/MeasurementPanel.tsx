"use client";

import { useId, useState } from "react";
import { MeasurementField } from "@/components/MeasurementField";
import { NoTapeMeasure } from "@/components/NoTapeMeasure";
import {
  FABRIC_LABELS,
  FIT_PREFERENCE_LABELS,
} from "@/lib/constants";
import type { FabricType, FitPreference, MeasurementKey } from "@/lib/types";
import { useFitStore } from "@/store/useFitStore";

const FIELDS: MeasurementKey[] = [
  "chestOrPtp",
  "frontLength",
  "shoulderWidth",
  "waistBelly",
];

const FIT_OPTIONS: FitPreference[] = [
  "fitted",
  "regular",
  "relaxed",
  "oversized",
];

const FABRIC_OPTIONS: FabricType[] = ["heavy_cotton", "blend", "athletic"];

export function MeasurementPanel({
  section = "all",
  headingAs = "h2",
}: {
  section?: "all" | "measure" | "prefs";
  headingAs?: "h2" | "p";
}) {
  const mode = useFitStore((state) => state.mode);
  const fitPreference = useFitStore((state) => state.fitPreference);
  const fabricType = useFitStore((state) => state.fabricType);
  const applyShrinkage = useFitStore((state) => state.applyShrinkage);
  const setMode = useFitStore((state) => state.setMode);
  const setFitPreference = useFitStore((state) => state.setFitPreference);
  const setFabricType = useFitStore((state) => state.setFabricType);
  const setApplyShrinkage = useFitStore((state) => state.setApplyShrinkage);
  const fabricId = useId();
  const [activeField, setActiveField] = useState<MeasurementKey>("chestOrPtp");
  const showMeasure = section === "all" || section === "measure";
  const showPrefs = section === "all" || section === "prefs";

  return (
    <section className="frost-card w-full min-w-0 max-w-full overflow-x-hidden rounded-3xl p-3 sm:p-5">
      {showMeasure ? (
        <>
          <div className="mb-4 w-full min-w-0 max-w-full">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Dual-mode input
            </p>
            {headingAs === "h2" ? (
              <h2 className="mt-1 text-xl font-semibold text-white">
                Capture a True 4XL Measurement (2027 Standard)
              </h2>
            ) : (
              <p className="mt-1 text-xl font-semibold text-white">
                Capture a True 4XL Measurement (2027 Standard)
              </p>
            )}
          </div>

          <div className="grid w-full min-w-0 max-w-full grid-cols-2 gap-2 rounded-2xl border border-line bg-canvas/50 p-1">
            <ModeTab
              active={mode === "body"}
              title="Measure My Body"
              onClick={() => setMode("body")}
            />
            <ModeTab
              active={mode === "shirt"}
              title="Measure a Plain Shirt"
              badge="Recommended & Easier"
              onClick={() => setMode("shirt")}
            />
          </div>

          <div className="mt-4 w-full min-w-0 max-w-full space-y-3">
            {FIELDS.map((field) => (
              <MeasurementField
                key={field}
                field={field}
                active={activeField === field}
                onFocus={() => setActiveField(field)}
              />
            ))}
          </div>

          {mode === "shirt" ? (
            <div className="mt-4">
              <NoTapeMeasure />
            </div>
          ) : null}
        </>
      ) : null}

      {showPrefs ? (
        <>
          {section === "prefs" ? (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Fit setup
              </p>
              <h3 className="mt-1 text-xl font-semibold text-white">
                Preference, fabric, and shrinkage
              </h3>
            </div>
          ) : null}

          <div className={`w-full min-w-0 max-w-full ${section === "all" ? "mt-5" : ""}`}>
            <p className="text-sm font-medium text-white">Fit preference</p>
            <div className="mt-2 flex w-full min-w-0 max-w-full flex-wrap gap-2">
              {FIT_OPTIONS.map((option) => {
                const active = fitPreference === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFitPreference(option)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      active
                        ? "border-exact bg-exact text-canvas"
                        : "border-line bg-card text-slate-200 hover:border-slate-500"
                    }`}
                  >
                    {FIT_PREFERENCE_LABELS[option]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 w-full min-w-0 max-w-full">
            <label htmlFor={fabricId} className="text-sm font-medium text-white">
              Fabric type
            </label>
            <select
              id={fabricId}
              value={fabricType}
              onChange={(event) => setFabricType(event.target.value as FabricType)}
              className="mt-2 w-full min-w-0 max-w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm text-white outline-none focus:border-exact"
            >
              {FABRIC_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {FABRIC_LABELS[option]}
                </option>
              ))}
            </select>
          </div>

          <label className="mt-5 flex w-full min-w-0 max-w-full items-start justify-between gap-4 rounded-2xl border border-line bg-canvas/40 px-3 py-3 sm:px-4">
            <span>
              <span className="block text-sm font-medium text-white">
                Apply First-Wash Shrinkage
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-400">
                Adds about 4% length allowance for 100% heavy cotton after the first
                wash.
              </span>
            </span>
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 accent-exact"
              checked={applyShrinkage}
              disabled={fabricType !== "heavy_cotton"}
              onChange={(event) => setApplyShrinkage(event.target.checked)}
            />
          </label>
        </>
      ) : null}
    </section>
  );
}

function ModeTab({
  active,
  title,
  badge,
  onClick,
}: {
  active: boolean;
  title: string;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-w-0 rounded-xl px-2 py-2.5 text-left transition sm:px-3 sm:py-3 ${
        active ? "bg-card text-white shadow-sm" : "text-slate-400 hover:text-white"
      }`}
    >
      <span className="block text-sm font-semibold">{title}</span>
      {badge ? (
        <span className="mt-1 inline-flex rounded-full bg-exact/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-exact">
          {badge}
        </span>
      ) : (
        <span className="mt-1 block text-[11px] text-slate-500">
          Circumference + ease
        </span>
      )}
    </button>
  );
}

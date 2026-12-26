"use client";

import { REGION_CHARTS, REGION_OPTIONS } from "@/lib/constants";
import type { Region, Unit } from "@/lib/types";
import { useFitStore } from "@/store/useFitStore";

export function TopBar() {
  const unit = useFitStore((state) => state.unit);
  const region = useFitStore((state) => state.region);
  const isSaved = useFitStore((state) => state.isSaved);
  const setUnit = useFitStore((state) => state.setUnit);
  const setRegion = useFitStore((state) => state.setRegion);
  const setFitCardOpen = useFitStore((state) => state.setFitCardOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-sm font-semibold tracking-tight text-exact">
              4X
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight text-white">
                XXXXL Size 2027
              </p>
              <p className="text-xs text-slate-400">Global 4XL 2027 Sizing</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setFitCardOpen(true)}
            className="relative rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium text-white transition hover:border-exact/60 sm:hidden"
          >
            My Fit Card
            {isSaved ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-exact px-1 text-[10px] font-bold text-canvas">
                1
              </span>
            ) : null}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <UnitToggle unit={unit} onChange={setUnit} />

          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 text-sm text-slate-200 sm:flex-none">
            <span className="text-xs uppercase tracking-wide text-slate-400">
              Region
            </span>
            <select
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none"
              value={region}
              onChange={(event) => setRegion(event.target.value as Region)}
              aria-label="Region filter"
            >
              {REGION_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-card text-white">
                  {REGION_CHARTS[option].label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setFitCardOpen(true)}
            className="relative hidden rounded-xl border border-line bg-card px-3 py-2 text-sm font-medium text-white transition hover:border-exact/60 sm:inline-flex"
          >
            My Fit Card
            {isSaved ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-exact px-1 text-[10px] font-bold text-canvas">
                1
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}

function UnitToggle({
  unit,
  onChange,
}: {
  unit: Unit;
  onChange: (unit: Unit) => void;
}) {
  return (
    <div
      className="inline-flex rounded-xl border border-line bg-card p-1"
      role="group"
      aria-label="Global unit toggle"
    >
      {(["in", "cm"] as const).map((option) => {
        const active = unit === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
              active
                ? "bg-exact text-canvas"
                : "text-slate-300 hover:text-white"
            }`}
            aria-pressed={active}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

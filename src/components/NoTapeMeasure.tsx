"use client";

import { useMemo, useState } from "react";
import { pitToPitFromReference } from "@/lib/calculations";
import { REFERENCE_OBJECTS } from "@/lib/constants";
import type { ReferenceObjectId } from "@/lib/types";
import { formatMeasurement } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

export function NoTapeMeasure() {
  const unit = useFitStore((state) => state.unit);
  const setMeasurement = useFitStore((state) => state.setMeasurement);
  const [open, setOpen] = useState(false);
  const [objectId, setObjectId] = useState<ReferenceObjectId>("a4");
  const [count, setCount] = useState("3.5");

  const objectWidth = REFERENCE_OBJECTS[objectId].widthDeciMm;
  const parsedCount = Number(count);
  const estimatedPtp = useMemo(() => {
    if (!Number.isFinite(parsedCount) || parsedCount <= 0) {
      return null;
    }
    return pitToPitFromReference(objectWidth, parsedCount);
  }, [objectWidth, parsedCount]);

  return (
    <div className="rounded-2xl border border-line bg-canvas/40">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
        aria-expanded={open}
      >
        <div>
          <p className="text-sm font-medium text-white">No-Tape-Measure Mode</p>
          <p className="text-xs text-slate-400">
            Count how many reference lengths fit across the shirt chest.
          </p>
        </div>
        <span className="text-xs uppercase tracking-wide text-slate-400">
          {open ? "Hide" : "Show"}
        </span>
      </button>

      {open ? (
        <div className="space-y-3 border-t border-line px-4 py-4">
          <div className="grid gap-2 sm:grid-cols-3">
            {(Object.keys(REFERENCE_OBJECTS) as ReferenceObjectId[]).map((id) => {
              const item = REFERENCE_OBJECTS[id];
              const selected = objectId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setObjectId(id)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    selected
                      ? "border-exact bg-exact/10"
                      : "border-line bg-card hover:border-slate-500"
                  }`}
                >
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.detail}</p>
                </button>
              );
            })}
          </div>

          <label className="block text-sm text-slate-300">
            How many lengths fit across the chest?
            <input
              type="number"
              min={0.5}
              step={0.1}
              value={count}
              onChange={(event) => setCount(event.target.value)}
              className="fit-number mt-2 w-full rounded-xl border border-line bg-card px-3 py-2 text-white outline-none focus:border-exact"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-300">
              Estimated pit-to-pit:{" "}
              <span className="font-semibold text-white">
                {estimatedPtp === null
                  ? "—"
                  : formatMeasurement(estimatedPtp, unit)}
              </span>
            </p>
            <button
              type="button"
              disabled={estimatedPtp === null}
              onClick={() => {
                if (estimatedPtp !== null) {
                  setMeasurement("chestOrPtp", estimatedPtp);
                }
              }}
              className="rounded-xl bg-exact px-4 py-2 text-sm font-semibold text-canvas disabled:cursor-not-allowed disabled:opacity-40"
            >
              Apply to pit-to-pit
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

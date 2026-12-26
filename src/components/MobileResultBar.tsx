"use client";

import { useMemo } from "react";
import { useFitComputation } from "@/hooks/useFitComputation";
import { matchAllBrands, targetFromComputation } from "@/lib/fitMatcher";
import { toDisplay } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

export function MobileResultBar() {
  const unit = useFitStore((state) => state.unit);
  const computation = useFitComputation();
  const exactCount = useMemo(() => {
    return matchAllBrands(targetFromComputation(computation)).filter(
      (match) => match.status === "exact",
    ).length;
  }, [computation]);

  const ptpLabel = formatTarget(computation.equivalentPtp, unit);
  const lengthLabel = formatTarget(computation.targetLength, unit);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 min-h-[4.75rem] border-t border-line bg-canvas/95 p-3 backdrop-blur-xl md:hidden">
      <button
        type="button"
        onClick={() => {
          const overlay = Array.from(
            document.querySelectorAll<HTMLElement>("[data-shirt-overlay]"),
          ).find((node) => node.getClientRects().length > 0);
          overlay?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        className="flex w-full items-center justify-between rounded-2xl border border-exact/40 bg-exact/10 px-3 py-3 text-left"
      >
        <span className="block w-full text-center text-[12px] font-semibold leading-5 text-white">
          Target: {ptpLabel} x {lengthLabel} • {exactCount} Exact Match
          {exactCount === 1 ? "" : "es"} ↓
        </span>
      </button>
    </div>
  );
}

function formatTarget(value: number, unit: "in" | "cm"): string {
  const amount = toDisplay(value, unit).toFixed(1);
  return unit === "in" ? `${amount}"` : `${amount} cm`;
}

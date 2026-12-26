"use client";

import { useMemo } from "react";
import { computeFit } from "@/lib/calculations";
import { useFitStore } from "@/store/useFitStore";

export function useFitComputation() {
  const mode = useFitStore((state) => state.mode);
  const region = useFitStore((state) => state.region);
  const chestOrPtp = useFitStore((state) => state.chestOrPtp);
  const frontLength = useFitStore((state) => state.frontLength);
  const shoulderWidth = useFitStore((state) => state.shoulderWidth);
  const waistBelly = useFitStore((state) => state.waistBelly);
  const fitPreference = useFitStore((state) => state.fitPreference);
  const fabricType = useFitStore((state) => state.fabricType);
  const applyShrinkage = useFitStore((state) => state.applyShrinkage);

  return useMemo(
    () =>
      computeFit({
        mode,
        region,
        measurements: {
          chestOrPtp,
          frontLength,
          shoulderWidth,
          waistBelly,
        },
        fitPreference,
        fabricType,
        applyShrinkage,
      }),
    [
      mode,
      region,
      chestOrPtp,
      frontLength,
      shoulderWidth,
      waistBelly,
      fitPreference,
      fabricType,
      applyShrinkage,
    ],
  );
}

"use client";

import { useMemo } from "react";
import { useFitComputation } from "@/hooks/useFitComputation";
import {
  matchAllBrands,
  targetFromComputation,
  type BrandMatch,
} from "@/lib/fitMatcher";
import { useFitStore } from "@/store/useFitStore";

export function useOverlayBrand(lockedBrandId?: string | null): BrandMatch | null {
  const computation = useFitComputation();
  const selectedBrandId = useFitStore((state) => state.selectedBrandId);
  const hoveredBrandId = useFitStore((state) => state.hoveredBrandId);

  return useMemo(() => {
    const matches = matchAllBrands(targetFromComputation(computation)).sort(
      (left, right) => right.matchScore - left.matchScore,
    );
    if (lockedBrandId) {
      return matches.find((match) => match.brand.id === lockedBrandId) ?? null;
    }
    const activeId = hoveredBrandId ?? selectedBrandId;
    return (
      matches.find((match) => match.brand.id === activeId) ?? matches[0] ?? null
    );
  }, [computation, hoveredBrandId, lockedBrandId, selectedBrandId]);
}

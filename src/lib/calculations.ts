import {
  FABRIC_EASE_DELTA_IN,
  FIT_PREFERENCE_EASE_IN,
  REGION_CHARTS,
  SHRINKAGE_PERCENT,
  TALL_RATIO_TOLERANCE,
} from "@/lib/constants";
import type {
  DeciMm,
  FabricType,
  FitComputation,
  FitPreference,
  FitVerdict,
  MeasureMode,
  MeasurementSet,
  Region,
  SizeFlag,
} from "@/lib/types";
import {
  halfDeciMm,
  inchesToDeciMm,
  percentOf,
  ratio,
} from "@/lib/units";

export function easeAllowanceDeciMm(
  fitPreference: FitPreference,
  fabricType: FabricType,
): DeciMm {
  const easeIn =
    FIT_PREFERENCE_EASE_IN[fitPreference] + FABRIC_EASE_DELTA_IN[fabricType];
  return inchesToDeciMm(Math.max(0.25, easeIn));
}

export function bodyCircumferenceToPtp(
  chestCircumference: DeciMm,
  fitPreference: FitPreference,
  fabricType: FabricType,
): DeciMm {
  return halfDeciMm(chestCircumference) + easeAllowanceDeciMm(fitPreference, fabricType);
}

export function applyLengthShrinkage(
  frontLength: DeciMm,
  fabricType: FabricType,
  applyShrinkage: boolean,
): { targetLength: DeciMm; shrinkageApplied: boolean } {
  const shrinkageApplied = applyShrinkage && fabricType === "heavy_cotton";
  if (!shrinkageApplied) {
    return { targetLength: frontLength, shrinkageApplied: false };
  }
  return {
    targetLength: frontLength + percentOf(frontLength, SHRINKAGE_PERCENT),
    shrinkageApplied: true,
  };
}

export function classifyVerdict(neededPtp: DeciMm, referencePtp: DeciMm): FitVerdict {
  const delta = referencePtp - neededPtp;
  const exactBand = inchesToDeciMm(0.5);
  if (Math.abs(delta) <= exactBand) {
    return "exact";
  }
  if (delta < 0) {
    return "snug";
  }
  return "roomy";
}

export function computeFit(input: {
  mode: MeasureMode;
  region: Region;
  measurements: MeasurementSet;
  fitPreference: FitPreference;
  fabricType: FabricType;
  applyShrinkage: boolean;
}): FitComputation {
  const chart = REGION_CHARTS[input.region];
  const referencePtp = inchesToDeciMm(chart.ptpIn);
  const referenceLength = inchesToDeciMm(chart.lengthIn);
  const easeAllowance = easeAllowanceDeciMm(input.fitPreference, input.fabricType);

  const halfChestOrPtp =
    input.mode === "body"
      ? halfDeciMm(input.measurements.chestOrPtp)
      : input.measurements.chestOrPtp;

  const equivalentPtp =
    input.mode === "body"
      ? halfChestOrPtp + easeAllowance
      : input.measurements.chestOrPtp;

  const { targetLength, shrinkageApplied } = applyLengthShrinkage(
    input.measurements.frontLength,
    input.fabricType,
    input.applyShrinkage,
  );

  const widthForRatio =
    input.mode === "body" ? halfChestOrPtp : input.measurements.chestOrPtp;
  const lengthToWidthRatio = ratio(targetLength, widthForRatio);
  const standardLengthToWidthRatio = ratio(referenceLength, referencePtp);
  const waistToChestRatio = ratio(
    input.measurements.waistBelly,
    input.measurements.chestOrPtp,
  );

  const flags: SizeFlag[] = [];
  if (lengthToWidthRatio > standardLengthToWidthRatio * TALL_RATIO_TOLERANCE) {
    flags.push("4XT");
  }
  if (input.measurements.waistBelly > input.measurements.chestOrPtp) {
    flags.push("4XB");
  }

  return {
    equivalentPtp,
    targetLength,
    halfChestOrPtp,
    easeAllowance,
    lengthToWidthRatio,
    standardLengthToWidthRatio,
    waistToChestRatio,
    flags,
    verdict: classifyVerdict(equivalentPtp, referencePtp),
    ptpDelta: referencePtp - equivalentPtp,
    lengthDelta: referenceLength - targetLength,
    referencePtp,
    referenceLength,
    shrinkageApplied,
  };
}

export function pitToPitFromReference(
  objectWidth: DeciMm,
  lengthsAcross: number,
): DeciMm {
  const safeCount = Math.max(0, lengthsAcross);
  return Math.round(objectWidth * safeCount);
}

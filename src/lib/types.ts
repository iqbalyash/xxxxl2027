export type Unit = "in" | "cm";

export type MeasureMode = "body" | "shirt";

export type Region =
  | "all"
  | "us"
  | "uk_eu"
  | "south_asia"
  | "east_asia"
  | "anz"
  | "mena"
  | "latam";

export type FitPreference = "fitted" | "regular" | "relaxed" | "oversized";

export type FabricType = "heavy_cotton" | "blend" | "athletic";

export type FitVerdict = "exact" | "snug" | "roomy";

export type SizeFlag = "4XT" | "4XB";

export type MeasurementKey =
  | "chestOrPtp"
  | "frontLength"
  | "shoulderWidth"
  | "waistBelly";

export type ReferenceObjectId = "a4" | "phone" | "credit_card";

/** Canonical length: integer tenths of a millimeter. Avoids inch/cm float drift. */
export type DeciMm = number;

export interface MeasurementSet {
  chestOrPtp: DeciMm;
  frontLength: DeciMm;
  shoulderWidth: DeciMm;
  waistBelly: DeciMm;
}

export interface RegionChart {
  id: Region;
  label: string;
  sizeLabel: string;
  ptpIn: number;
  lengthIn: number;
  shoulderIn: number;
  note: string;
}

export interface FitComputation {
  equivalentPtp: DeciMm;
  targetLength: DeciMm;
  halfChestOrPtp: DeciMm;
  easeAllowance: DeciMm;
  lengthToWidthRatio: number;
  standardLengthToWidthRatio: number;
  waistToChestRatio: number;
  flags: SizeFlag[];
  verdict: FitVerdict;
  ptpDelta: DeciMm;
  lengthDelta: DeciMm;
  referencePtp: DeciMm;
  referenceLength: DeciMm;
  shrinkageApplied: boolean;
}

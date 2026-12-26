import { inchesToDeciMm } from "@/lib/units";
import type {
  FabricType,
  FitPreference,
  MeasureMode,
  MeasurementKey,
  MeasurementSet,
  ReferenceObjectId,
  Region,
  RegionChart,
} from "@/lib/types";

export const STORAGE_KEY = "xxxxlsize2027-fit-card";

export const REGION_CHARTS: Record<Region, RegionChart> = {
  all: {
    id: "all",
    label: "All",
    sizeLabel: "Global 4XL 2027 Sizing",
    ptpIn: 29.5,
    lengthIn: 33.0,
    shoulderIn: 22.5,
    note: "Blended 4XL benchmark across US, UK/EU, Asia, ANZ, MENA, and LATAM charts.",
  },
  us: {
    id: "us",
    label: "US / North America",
    sizeLabel: "US 4XL",
    ptpIn: 30.0,
    lengthIn: 33.5,
    shoulderIn: 23.0,
    note: "US 4XL tees typically run wider through the chest and longer in the body.",
  },
  uk_eu: {
    id: "uk_eu",
    label: "UK / Europe",
    sizeLabel: "UK/EU 4XL",
    ptpIn: 29.5,
    lengthIn: 33.0,
    shoulderIn: 22.5,
    note: "UK/EU 4XL sits close to the global benchmark, with modest regional variance.",
  },
  south_asia: {
    id: "south_asia",
    label: "South Asia (PK / IN / BD)",
    sizeLabel: "South Asia 4XL",
    ptpIn: 28.5,
    lengthIn: 32.0,
    shoulderIn: 22.0,
    note: "South Asian 4XL charts often run shorter and slightly narrower than US 4XL.",
  },
  east_asia: {
    id: "east_asia",
    label: "East Asia (JP / CN / KR)",
    sizeLabel: "East Asia 4XL",
    ptpIn: 27.5,
    lengthIn: 31.5,
    shoulderIn: 21.5,
    note: "East Asian 4XL labels commonly map closer to a Western 2XL–3XL chest.",
  },
  anz: {
    id: "anz",
    label: "ANZ (AU / NZ)",
    sizeLabel: "ANZ 4XL",
    ptpIn: 28.5,
    lengthIn: 32.5,
    shoulderIn: 22.0,
    note: "Australia and New Zealand 4XL tees often sit between UK/EU and South Asian charts.",
  },
  mena: {
    id: "mena",
    label: "MENA (Middle East & North Africa)",
    sizeLabel: "MENA 4XL",
    ptpIn: 27.5,
    lengthIn: 31.5,
    shoulderIn: 21.5,
    note: "Middle East and North Africa 4XL labels commonly run closer to a Western 3XL chest.",
  },
  latam: {
    id: "latam",
    label: "LATAM (Latin America)",
    sizeLabel: "LATAM 4XL",
    ptpIn: 27.5,
    lengthIn: 31.5,
    shoulderIn: 21.5,
    note: "Latin American 4XL charts often run narrower and shorter than US 4XL.",
  },
};

export const REGION_OPTIONS: Region[] = [
  "all",
  "us",
  "uk_eu",
  "south_asia",
  "east_asia",
  "anz",
  "mena",
  "latam",
];

export const FIT_PREFERENCE_EASE_IN: Record<FitPreference, number> = {
  fitted: 0.5,
  regular: 1.25,
  relaxed: 2.0,
  oversized: 3.0,
};

export const FABRIC_EASE_DELTA_IN: Record<FabricType, number> = {
  heavy_cotton: 0.25,
  blend: 0,
  athletic: -0.5,
};

export const FIT_PREFERENCE_LABELS: Record<FitPreference, string> = {
  fitted: "Fitted",
  regular: "Regular",
  relaxed: "Relaxed",
  oversized: "Oversized",
};

export const FABRIC_LABELS: Record<FabricType, string> = {
  heavy_cotton: "100% Heavy Cotton",
  blend: "Cotton-Poly Blend",
  athletic: "Athletic/Stretch",
};

export const SHRINKAGE_PERCENT = 4;

export const TALL_RATIO_TOLERANCE = 1.03;

export const DEFAULT_BODY: MeasurementSet = {
  chestOrPtp: inchesToDeciMm(58),
  frontLength: inchesToDeciMm(32),
  shoulderWidth: inchesToDeciMm(22),
  waistBelly: inchesToDeciMm(56),
};

export const DEFAULT_SHIRT: MeasurementSet = {
  chestOrPtp: inchesToDeciMm(29),
  frontLength: inchesToDeciMm(33),
  shoulderWidth: inchesToDeciMm(23),
  waistBelly: inchesToDeciMm(29),
};

export interface FieldRange {
  minIn: number;
  maxIn: number;
  stepIn: number;
}

export const BODY_RANGES: Record<MeasurementKey, FieldRange> = {
  chestOrPtp: { minIn: 40, maxIn: 80, stepIn: 0.1 },
  frontLength: { minIn: 24, maxIn: 42, stepIn: 0.1 },
  shoulderWidth: { minIn: 16, maxIn: 28, stepIn: 0.1 },
  waistBelly: { minIn: 36, maxIn: 82, stepIn: 0.1 },
};

export const SHIRT_RANGES: Record<MeasurementKey, FieldRange> = {
  chestOrPtp: { minIn: 20, maxIn: 42, stepIn: 0.1 },
  frontLength: { minIn: 24, maxIn: 42, stepIn: 0.1 },
  shoulderWidth: { minIn: 16, maxIn: 28, stepIn: 0.1 },
  waistBelly: { minIn: 20, maxIn: 44, stepIn: 0.1 },
};

export const FIELD_COPY: Record<
  MeasureMode,
  Record<
    MeasurementKey,
    { label: string; hint: string; diagramCaption: string }
  >
> = {
  body: {
    chestOrPtp: {
      label: "Chest circumference",
      hint: "Wrap the tape around the fullest part of the chest, under the arms.",
      diagramCaption: "Fullest chest, tape level under the arms",
    },
    frontLength: {
      label: "Front length",
      hint: "From the high shoulder point down to the hem you want.",
      diagramCaption: "High shoulder point to desired hem",
    },
    shoulderWidth: {
      label: "Shoulder width",
      hint: "From shoulder bone to shoulder bone across the back.",
      diagramCaption: "Shoulder bone to shoulder bone",
    },
    waistBelly: {
      label: "Waist / belly",
      hint: "Around the fullest part of the belly, not the natural waist.",
      diagramCaption: "Fullest belly, tape parallel to the floor",
    },
  },
  shirt: {
    chestOrPtp: {
      label: "Pit-to-pit",
      hint: "Lay the shirt flat. Measure 1 inch below the armhole seam, seam to seam.",
      diagramCaption: "1 inch below armhole seam",
    },
    frontLength: {
      label: "Front length",
      hint: "From the high shoulder point to the bottom hem, shirt laid flat.",
      diagramCaption: "High shoulder point to bottom hem",
    },
    shoulderWidth: {
      label: "Shoulder width",
      hint: "Seam to seam across the back, shirt laid flat.",
      diagramCaption: "Shoulder seam to shoulder seam",
    },
    waistBelly: {
      label: "Waist / belly width",
      hint: "Flat width across the shirt at the belly line.",
      diagramCaption: "Flat width at the belly line",
    },
  },
};

export const REFERENCE_OBJECTS: Record<
  ReferenceObjectId,
  { id: ReferenceObjectId; label: string; widthDeciMm: number; detail: string }
> = {
  a4: {
    id: "a4",
    label: "A4 Sheet",
    widthDeciMm: 2100,
    detail: 'Width 8.27" / 210 mm',
  },
  phone: {
    id: "phone",
    label: '6.1" Smartphone',
    widthDeciMm: 1549,
    detail: 'Standard 6.1" phone width',
  },
  credit_card: {
    id: "credit_card",
    label: "Credit Card",
    widthDeciMm: 856,
    detail: 'ISO card width 3.37"',
  },
};

export function rangesForMode(mode: MeasureMode) {
  return mode === "body" ? BODY_RANGES : SHIRT_RANGES;
}

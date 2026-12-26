import type {
  FabricType,
  FitPreference,
  MeasureMode,
  Region,
  Unit,
} from "@/lib/types";

export interface ShareableFitState {
  mode: MeasureMode;
  unit: Unit;
  region: Region;
  ptp: number;
  len: number;
  shoulder: number;
  waist: number;
  fit: FitPreference;
  fabric: FabricType;
  shrink: boolean;
}

const MODES: MeasureMode[] = ["body", "shirt"];
const UNITS: Unit[] = ["in", "cm"];
const REGIONS: Region[] = [
  "all",
  "us",
  "uk_eu",
  "south_asia",
  "east_asia",
  "anz",
  "mena",
  "latam",
];
const FITS: FitPreference[] = ["fitted", "regular", "relaxed", "oversized"];
const FABRICS: FabricType[] = ["heavy_cotton", "blend", "athletic"];

function readEnum<T extends string>(
  value: string | null,
  allowed: T[],
): T | null {
  if (!value) {
    return null;
  }
  return allowed.includes(value as T) ? (value as T) : null;
}

function readNumber(value: string | null): number | null {
  if (!value) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function encodeShareParams(state: ShareableFitState): string {
  const params = new URLSearchParams({
    mode: state.mode,
    ptp: state.ptp.toFixed(1),
    len: state.len.toFixed(1),
    fit: state.fit,
    unit: state.unit,
    shoulder: state.shoulder.toFixed(1),
    waist: state.waist.toFixed(1),
    fabric: state.fabric,
    shrink: state.shrink ? "1" : "0",
    region: state.region,
  });
  return params.toString();
}

export function decodeShareParams(
  search: string,
): Partial<ShareableFitState> | null {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );
  if (![...params.keys()].length) {
    return null;
  }

  const decoded: Partial<ShareableFitState> = {};
  const mode = readEnum(params.get("mode"), MODES);
  const unit = readEnum(params.get("unit"), UNITS);
  const region = readEnum(params.get("region"), REGIONS);
  const fit = readEnum(params.get("fit"), FITS);
  const fabric = readEnum(params.get("fabric"), FABRICS);
  const ptp = readNumber(params.get("ptp"));
  const len = readNumber(params.get("len"));
  const shoulder = readNumber(params.get("shoulder"));
  const waist = readNumber(params.get("waist"));
  const shrink = params.get("shrink");

  if (mode) decoded.mode = mode;
  if (unit) decoded.unit = unit;
  if (region) decoded.region = region;
  if (fit) decoded.fit = fit;
  if (fabric) decoded.fabric = fabric;
  if (ptp !== null) decoded.ptp = ptp;
  if (len !== null) decoded.len = len;
  if (shoulder !== null) decoded.shoulder = shoulder;
  if (waist !== null) decoded.waist = waist;
  if (shrink === "1" || shrink === "0") decoded.shrink = shrink === "1";

  return Object.keys(decoded).length > 0 ? decoded : null;
}

export function buildShareUrl(state: ShareableFitState): string {
  const url = new URL(window.location.href);
  url.search = encodeShareParams(state);
  return url.toString();
}

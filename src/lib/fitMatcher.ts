import { BRANDS, type BrandSpec, type CommunityVotes } from "@/data/brands";
import type { DeciMm, FitComputation } from "@/lib/types";
import { deciMmToInches, inchesToDeciMm } from "@/lib/units";

export type MatchStatus = "exact" | "snug" | "roomy";

export interface MatchTarget {
  ptp: DeciMm;
  length: DeciMm;
}

export interface TwinTarget {
  ptpInches: number;
  lengthInches: number;
}

export interface BrandMatch {
  brand: BrandSpec;
  matchScore: number;
  deltaWidth: DeciMm;
  deltaLength: DeciMm;
  status: MatchStatus;
  suggestion: string | null;
  distanceMm: number;
}

export const EXACT_WIDTH_IN = 0.6;
export const EXACT_LENGTH_IN = 1.0;
export const FALLBACK_NARROW_IN = 1.5;

export function targetFromComputation(computation: FitComputation): MatchTarget {
  return {
    ptp: computation.equivalentPtp,
    length: computation.targetLength,
  };
}

export function brandWidth(brand: BrandSpec): DeciMm {
  return inchesToDeciMm(brand.ptpInches);
}

export function brandLength(brand: BrandSpec): DeciMm {
  return inchesToDeciMm(brand.lengthInches);
}

export function millimeterDistance(
  widthA: DeciMm,
  lengthA: DeciMm,
  widthB: DeciMm,
  lengthB: DeciMm,
): number {
  const deltaWidthMm = (widthA - widthB) / 10;
  const deltaLengthMm = (lengthA - lengthB) / 10;
  return Math.round(Math.hypot(deltaWidthMm, deltaLengthMm) * 10) / 10;
}

export function scoreMatch(deltaWidth: DeciMm, deltaLength: DeciMm): number {
  const widthIn = Math.abs(deciMmToInches(deltaWidth));
  const lengthIn = Math.abs(deciMmToInches(deltaLength));
  const widthScore = Math.max(0, 100 - widthIn * 50);
  const lengthScore = Math.max(0, 100 - lengthIn * 25);
  return Math.round(widthScore * 0.7 + lengthScore * 0.3);
}

export function classifyMatch(
  deltaWidth: DeciMm,
  deltaLength: DeciMm,
): { status: MatchStatus; suggestion: string | null } {
  const widthIn = deciMmToInches(deltaWidth);
  const lengthIn = deciMmToInches(deltaLength);

  if (Math.abs(widthIn) <= EXACT_WIDTH_IN && Math.abs(lengthIn) <= EXACT_LENGTH_IN) {
    return { status: "exact", suggestion: null };
  }

  if (widthIn < -EXACT_WIDTH_IN) {
    return {
      status: "snug",
      suggestion: "Suggest sizing up to 5XL",
    };
  }

  if (widthIn > EXACT_WIDTH_IN) {
    return {
      status: "roomy",
      suggestion: "Suggest sizing down to 3XL if desired",
    };
  }

  if (lengthIn < -EXACT_LENGTH_IN) {
    return {
      status: "snug",
      suggestion: "Length runs short; consider a tall cut",
    };
  }

  return {
    status: "roomy",
    suggestion: "Length runs long versus your baseline",
  };
}

export function matchBrand(brand: BrandSpec, target: MatchTarget): BrandMatch {
  const deltaWidth = brandWidth(brand) - target.ptp;
  const deltaLength = brandLength(brand) - target.length;
  const { status, suggestion } = classifyMatch(deltaWidth, deltaLength);

  return {
    brand,
    matchScore: scoreMatch(deltaWidth, deltaLength),
    deltaWidth,
    deltaLength,
    status,
    suggestion,
    distanceMm: millimeterDistance(
      brandWidth(brand),
      brandLength(brand),
      target.ptp,
      target.length,
    ),
  };
}

export function matchAllBrands(
  target: MatchTarget,
  brands: BrandSpec[] = BRANDS,
): BrandMatch[] {
  return brands.map((brand) => matchBrand(brand, target));
}

export function findExactTwins(
  targetSpec: TwinTarget | BrandSpec,
  excludeId?: string,
  brands: BrandSpec[] = BRANDS,
): BrandMatch[] {
  const target: MatchTarget = {
    ptp: inchesToDeciMm(targetSpec.ptpInches),
    length: inchesToDeciMm(targetSpec.lengthInches),
  };

  return brands
    .filter((brand) => brand.id !== excludeId)
    .map((brand) => matchBrand(brand, target))
    .sort((left, right) => left.distanceMm - right.distanceMm)
    .slice(0, 3);
}

export function isFallbackNarrow(match: BrandMatch): boolean {
  return deciMmToInches(match.deltaWidth) < -FALLBACK_NARROW_IN;
}

export function communityFitTag(votes: CommunityVotes): string {
  if (votes.small > votes.trueToSize && votes.small > votes.large) {
    return "Runs Small";
  }
  if (votes.large > votes.trueToSize && votes.large > votes.small) {
    return "Runs Large";
  }
  return "True";
}

export function isBigFriendly(brand: BrandSpec): boolean {
  return (
    brand.tagSize === "5XL" ||
    brand.tagSize === "4XB" ||
    brand.fitCut === "Boxy" ||
    brand.fitCut === "Relaxed" ||
    brand.ptpInches >= 30
  );
}

export function isTallFriendly(brand: BrandSpec): boolean {
  return brand.tagSize === "4XT" || brand.lengthInches >= 34;
}

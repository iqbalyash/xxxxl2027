import type { DeciMm, Unit } from "@/lib/types";

/** 1 inch = 25.4 mm = 254 tenths of a millimeter. */
export const DECI_MM_PER_INCH = 254;

/** 1 cm = 10 mm = 100 tenths of a millimeter. */
export const DECI_MM_PER_CM = 100;

export function inchesToDeciMm(inches: number): DeciMm {
  return Math.round(inches * DECI_MM_PER_INCH);
}

export function cmToDeciMm(cm: number): DeciMm {
  return Math.round(cm * DECI_MM_PER_CM);
}

export function deciMmToInches(value: DeciMm): number {
  return Math.round((value / DECI_MM_PER_INCH) * 10) / 10;
}

export function deciMmToCm(value: DeciMm): number {
  return Math.round(value / 10) / 10;
}

export function toDisplay(value: DeciMm, unit: Unit): number {
  return unit === "in" ? deciMmToInches(value) : deciMmToCm(value);
}

export function fromDisplay(value: number, unit: Unit): DeciMm {
  return unit === "in" ? inchesToDeciMm(value) : cmToDeciMm(value);
}

export function formatMeasurement(value: DeciMm, unit: Unit): string {
  const amount = toDisplay(value, unit).toFixed(1);
  return `${amount} ${unit === "in" ? "in" : "cm"}`;
}

export function unitLabel(unit: Unit): string {
  return unit === "in" ? "in" : "cm";
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function halfDeciMm(value: DeciMm): DeciMm {
  return Math.round(value / 2);
}

export function doubleDeciMm(value: DeciMm): DeciMm {
  return value * 2;
}

export function percentOf(value: DeciMm, percent: number): DeciMm {
  return Math.round((value * percent) / 100);
}

export function ratio(numerator: DeciMm, denominator: DeciMm): number {
  if (denominator === 0) {
    return 0;
  }
  return Math.round((numerator / denominator) * 1000) / 1000;
}

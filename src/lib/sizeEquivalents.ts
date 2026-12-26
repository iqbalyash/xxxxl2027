export interface RegionalEquivalent {
  us: string;
  ukEu: string;
  asia: string;
  summary: string;
}

interface SizeBand {
  label: string;
  ptpIn: number;
}

const US_BANDS: SizeBand[] = [
  { label: "US 3XL", ptpIn: 28.0 },
  { label: "US 4XL", ptpIn: 30.0 },
  { label: "US 5XL", ptpIn: 32.0 },
  { label: "US 6XL", ptpIn: 34.0 },
];

const UK_BANDS: SizeBand[] = [
  { label: "UK 3XL", ptpIn: 27.5 },
  { label: "UK 4XL", ptpIn: 29.5 },
  { label: "UK 5XL", ptpIn: 31.5 },
  { label: "UK 6XL", ptpIn: 33.5 },
];

const ASIA_BANDS: SizeBand[] = [
  { label: "Asia 4XL", ptpIn: 27.5 },
  { label: "Asia 5XL", ptpIn: 28.5 },
  { label: "Asia 6XL", ptpIn: 29.5 },
  { label: "Asia 7XL", ptpIn: 30.5 },
];

function closestBand(ptpIn: number, bands: SizeBand[]): string {
  return bands.reduce((best, band) =>
    Math.abs(band.ptpIn - ptpIn) < Math.abs(best.ptpIn - ptpIn) ? band : best,
  ).label;
}

export function regionalEquivalents(ptpInches: number): RegionalEquivalent {
  const us = closestBand(ptpInches, US_BANDS);
  const ukEu = closestBand(ptpInches, UK_BANDS);
  const asia = closestBand(ptpInches, ASIA_BANDS);
  return {
    us,
    ukEu,
    asia,
    summary: `${us} / ${ukEu} / ${asia}`,
  };
}

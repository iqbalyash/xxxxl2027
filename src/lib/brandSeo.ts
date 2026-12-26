import {
  getClosestBrandTwins,
  type BrandSpec,
} from "@/data/brands";
import { FABRIC_LABELS } from "@/lib/constants";

export const SITE_URL = "https://xxxxlsize2027.com";

export function brandPageTitle(brand: BrandSpec): string {
  return `${brand.brandName} ${brand.tagSize} (${brand.region}) Size Guide 2027 — Flat-Lay Fit & Comparison`;
}

export function brandPageDescription(brand: BrandSpec): string {
  return `Check exact ${brand.brandName} ${brand.modelName} ${brand.tagSize} measurements (${brand.ptpInches}" pit-to-pit, ${brand.lengthInches}" length). Compare against your baseline shirt and see the closest 4XL global twins.`;
}

export function brandCanonicalUrl(brand: BrandSpec): string {
  return `${SITE_URL}/brand/${brand.slug}`;
}

export function inchesToCm(inches: number): number {
  return Math.round(inches * 2.54 * 10) / 10;
}

export function brandTldr(brand: BrandSpec): string {
  const vsUsFourXl =
    brand.ptpInches > 30
      ? "wider"
      : brand.ptpInches < 28
        ? "narrower"
        : "similar";

  return `${brand.brandName} ${brand.modelName} (${brand.tagSize}, ${brand.region}) measures approximately ${brand.ptpInches}" pit-to-pit and ${brand.lengthInches}" front length—running ${vsUsFourXl} to a typical US 4XL.`;
}

export function usFourXlContext(brand: BrandSpec): string {
  const ptp = brand.ptpInches.toFixed(1);
  if (brand.ptpInches < 28) {
    return `${brand.brandName} ${brand.modelName} ${brand.tagSize} measures ${ptp}" pit-to-pit, which sits below the standard US 4XL range of 28–30". This ${brand.region} cut runs smaller through the chest than a typical US 4XL.`;
  }
  if (brand.ptpInches > 30) {
    return `${brand.brandName} ${brand.modelName} ${brand.tagSize} measures ${ptp}" pit-to-pit, which sits above the standard US 4XL range of 28–30". This cut runs larger through the chest than a typical US 4XL.`;
  }
  return `${brand.brandName} ${brand.modelName} ${brand.tagSize} measures ${ptp}" pit-to-pit, which sits inside the standard US 4XL range of 28–30". Chest width is in line with a typical US 4XL, so length, shoulder, and fabric still decide the final fit.`;
}

export function shrinkageContext(brand: BrandSpec): string {
  const washed = (brand.lengthInches * (1 - brand.shrinkagePct / 100)).toFixed(1);
  if (brand.fabricType === "heavy_cotton") {
    return `This shirt is ${FABRIC_LABELS[brand.fabricType]}. First-wash cotton shrinkage of about ${brand.shrinkagePct}% can pull the ${brand.lengthInches.toFixed(1)}" hem toward ${washed}" after washing, so leave length room if you need the original hem.`;
  }
  return `This shirt is ${FABRIC_LABELS[brand.fabricType]} with about ${brand.shrinkagePct}% listed shrinkage. First-wash cotton hem loss is milder than on 100% heavy cotton, and the published ${brand.lengthInches.toFixed(1)}" length is the starting spec before any wash.`;
}

export function brandFaqs(brand: BrandSpec): { question: string; answer: string }[] {
  const twins = getClosestBrandTwins(brand);
  const twinList = twins
    .map(
      (twin) =>
        `${twin.brandName} ${twin.modelName} ${twin.tagSize} (${twin.ptpInches}" × ${twin.lengthInches}")`,
    )
    .join("; ");

  return [
    {
      question: `What are the exact ${brand.brandName} ${brand.tagSize} measurements?`,
      answer: `${brand.brandName} ${brand.modelName} ${brand.tagSize} is listed at ${brand.ptpInches}" pit-to-pit (${inchesToCm(brand.ptpInches)} cm), ${brand.lengthInches}" front length (${inchesToCm(brand.lengthInches)} cm), and ${brand.shoulderInches}" shoulder width. The cut is ${brand.fitCut} and the fabric is ${FABRIC_LABELS[brand.fabricType]}.`,
    },
    {
      question: `Does ${brand.brandName} ${brand.tagSize} run smaller or larger than a US 4XL?`,
      answer: usFourXlContext(brand),
    },
    {
      question: `How does first-wash shrinkage affect ${brand.brandName} ${brand.tagSize} length?`,
      answer: shrinkageContext(brand),
    },
    {
      question: `Which global 4XL shirts are the closest twins to ${brand.brandName} ${brand.modelName}?`,
      answer: `The closest flat-lay twins by pit-to-pit and length are ${twinList}. Open those size guides to compare the same baseline against each cut.`,
    },
    {
      question: `How do I compare ${brand.brandName} ${brand.tagSize} against my own baseline shirt?`,
      answer: `The overlay on this page locks ${brand.brandName} ${brand.tagSize} against the baseline saved in XXXXL Size 2027. Measure a plain shirt or your body on the homepage, then return here to read the width and length deltas and the Exact Match, Slightly Snug, or Roomy badge.`,
    },
  ];
}

export function brandJsonLd(brand: BrandSpec) {
  const faqs = brandFaqs(brand);
  const url = brandCanonicalUrl(brand);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Global 4XL 2027 Sizing",
            item: `${SITE_URL}/#brand-matrix`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${brand.brandName} ${brand.tagSize}`,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

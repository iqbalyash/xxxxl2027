import { BRANDS, type BrandRegion, type BrandSpec } from "@/data/brands";

export interface RegionFaq {
  question: string;
  answer: string;
}

export interface RegionMeta {
  slug: string;
  regionKey: BrandRegion;
  name: string;
  shortName: string;
  heroTitle: string;
  metaDescription: string;
  summary: string;
  typicalPtpRange: string;
  typicalLengthRange: string;
  fitNote: string;
  faqs: RegionFaq[];
}

export const REGIONS: RegionMeta[] = [
  {
    slug: "us",
    regionKey: "US",
    name: "US & North America",
    shortName: "US",
    heroTitle: "US & North America 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare US 4XL and XXXXL shirt measurements for 2027. See typical pit-to-pit, front length, and boxy workwear cuts across North American brands.",
    summary:
      "US and North American 4XL shirts usually run wider through the chest and longer in the body than the same tag in Asia, MENA, or LATAM. Workwear labels often add extra room through the torso.",
    typicalPtpRange: "28.5–31.5 in",
    typicalLengthRange: "32.5–36.0 in",
    fitNote:
      "US workwear runs boxy. A US 4XL often sits near 30 inches pit-to-pit, with relaxed and boxy cuts going wider.",
    faqs: [
      {
        question: "What is a typical US 4XL pit-to-pit in 2027?",
        answer:
          "Most US 4XL tees in this catalog measure about 28.5–31.5 inches pit-to-pit. Standard fashion tees cluster near 30 inches, while boxy workwear can run wider.",
      },
      {
        question: "Do US 4XL shirts run larger than East Asian 4XL?",
        answer:
          "Yes. East Asian 4XL labels in this catalog commonly measure 25.0–26.5 inches pit-to-pit, about 1–2 sizes smaller than a typical US 4XL chest.",
      },
      {
        question: "Should I size up from a US 4XL for workwear?",
        answer:
          "Check the flat-lay numbers first. US workwear often already runs boxy, so a 4XL work shirt can match or exceed a fashion 4XL. Compare pit-to-pit and length against a shirt you already own.",
      },
    ],
  },
  {
    slug: "uk-eu",
    regionKey: "UK/EU",
    name: "UK & Europe",
    shortName: "UK/EU",
    heroTitle: "UK & Europe 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare UK and European 4XL shirt measurements for 2027. Review typical pit-to-pit, length, and how UK/EU cuts sit against US 4XL.",
    summary:
      "UK and European 4XL charts sit close to the global benchmark, usually a little narrower and shorter than US 4XL. High-street and supermarket labels vary by cut more than by country.",
    typicalPtpRange: "27.0–30.0 in",
    typicalLengthRange: "31.0–33.0 in",
    fitNote:
      "UK/EU 4XL often lands near 28–29 inches pit-to-pit. Slim European cuts can feel closer to a US 3XL chest.",
    faqs: [
      {
        question: "How does a UK/EU 4XL compare with a US 4XL?",
        answer:
          "UK/EU 4XL shirts in this catalog typically measure 27.0–30.0 inches pit-to-pit and 31.0–33.0 inches long. Many sit slightly under a standard US 4XL chest and hem.",
      },
      {
        question: "Are UK and EU 4XL sizes the same?",
        answer:
          "Retailers often share similar 4XL chest ranges, but the cut still depends on the brand. Always compare the product chart pit-to-pit rather than assuming UK and EU tags match.",
      },
      {
        question: "Which UK/EU 4XL shirts run closest to US workwear?",
        answer:
          "Relaxed and regular UK/EU 4XL tees near 29–30 inches pit-to-pit sit closest to US fashion 4XL. Slim high-street cuts usually need a size check against your baseline shirt.",
      },
    ],
  },
  {
    slug: "south-asia",
    regionKey: "South Asia",
    name: "South Asia",
    shortName: "South Asia",
    heroTitle: "South Asia 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare Pakistan, India, and Bangladesh 4XL shirt measurements for 2027. See local vs export cuts, pit-to-pit ranges, and length.",
    summary:
      "South Asian 4XL charts cover Pakistan, India, and Bangladesh. Local retail cuts often run shorter and slightly narrower than US 4XL, while export or international lines can sit closer to Western charts.",
    typicalPtpRange: "26.5–30.0 in",
    typicalLengthRange: "30.5–33.0 in",
    fitNote:
      "South Asia varies by local vs export cut. Local 4XL tees often run shorter; export lines can approach UK/EU or US chest width.",
    faqs: [
      {
        question: "Why do South Asian 4XL sizes vary so much?",
        answer:
          "Local retail cuts and export cuts are not the same garment. A domestic 4XL can measure closer to 26.5–28 inches pit-to-pit, while an export 4XL may reach 29–30 inches.",
      },
      {
        question: "Is a South Asian 4XL the same as a US 4XL?",
        answer:
          "Usually no. Many South Asian 4XL shirts in this catalog run shorter and slightly narrower than a typical US 4XL. Compare the flat-lay chart before ordering.",
      },
      {
        question: "Should I trust the 4XL tag on South Asian ethnic or casual wear?",
        answer:
          "Use the brand measurement chart. Kurtas, casual tees, and export basics can share a 4XL tag while differing by several inches in chest and length.",
      },
    ],
  },
  {
    slug: "east-asia",
    regionKey: "East Asia",
    name: "East Asia",
    shortName: "East Asia",
    heroTitle: "East Asia 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare Japan, China, and South Korea 4XL shirt measurements for 2027. East Asian 4XL often runs 1–2 sizes smaller than US 4XL.",
    summary:
      "East Asian 4XL labels from Japan, China, and South Korea commonly map closer to a Western 2XL–3XL chest. Length is also shorter than most US 4XL tees.",
    typicalPtpRange: "25.0–26.5 in",
    typicalLengthRange: "29.5–30.5 in",
    fitNote:
      "East Asia runs 1–2 sizes smaller than US. A labeled East Asian 4XL often measures about 25–26.5 inches pit-to-pit.",
    faqs: [
      {
        question: "How much smaller is an East Asian 4XL than a US 4XL?",
        answer:
          "In this catalog, East Asian 4XL shirts typically measure 25.0–26.5 inches pit-to-pit versus about 28.5–31.5 inches for US 4XL. That gap is often 1–2 Western sizes.",
      },
      {
        question: "Will a Japanese or Korean 4XL fit a US 4XL shopper?",
        answer:
          "Often it will feel closer to a US 2XL or 3XL. Measure a shirt that already fits, then compare pit-to-pit and length on the brand page before ordering.",
      },
      {
        question: "Do Uniqlo and other East Asian brands publish flat-lay charts?",
        answer:
          "Many do, and those charts are more reliable than the tag. Use pit-to-pit and front length, then confirm the current product page because seasonal cuts can change.",
      },
    ],
  },
  {
    slug: "anz",
    regionKey: "ANZ",
    name: "Australia & New Zealand",
    shortName: "ANZ",
    heroTitle: "ANZ 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare Australia and New Zealand 4XL shirt measurements for 2027. See typical ANZ pit-to-pit, length, and how ANZ cuts sit between UK and US charts.",
    summary:
      "Australia and New Zealand 4XL tees often sit between UK/EU and South Asian charts. Some workwear and outdoor labels run closer to US width, so the brand chart still matters.",
    typicalPtpRange: "27.5–29.5 in",
    typicalLengthRange: "31.5–33.5 in",
    fitNote:
      "ANZ 4XL often sits between UK/EU and US. Expect roughly 27.5–29.5 inches pit-to-pit unless the brand uses a boxy workwear cut.",
    faqs: [
      {
        question: "Is an Australian 4XL the same as a US 4XL?",
        answer:
          "Not always. ANZ 4XL shirts in this catalog typically measure 27.5–29.5 inches pit-to-pit, which can sit slightly under a standard US 4XL chest.",
      },
      {
        question: "Do New Zealand 4XL charts match Australian charts?",
        answer:
          "Many ANZ retailers share similar ranges, but each brand still publishes its own cut. Compare pit-to-pit and length rather than assuming AU and NZ tags are identical.",
      },
      {
        question: "Which ANZ 4XL shirts run closest to UK/EU?",
        answer:
          "Regular ANZ fashion tees near 28–29 inches pit-to-pit often sit close to UK/EU 4XL. Outdoor and workwear cuts can run wider, so check the brand page.",
      },
    ],
  },
  {
    slug: "mena",
    regionKey: "MENA",
    name: "Middle East & North Africa",
    shortName: "MENA",
    heroTitle: "MENA 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare Middle East and North Africa 4XL shirt measurements for 2027. MENA 4XL labels often run closer to a Western 3XL chest.",
    summary:
      "Middle East and North Africa 4XL labels commonly run closer to a Western 3XL chest. Length is also shorter than most US 4XL workwear.",
    typicalPtpRange: "27.0–27.5 in",
    typicalLengthRange: "31.0–31.5 in",
    fitNote:
      "MENA 4XL commonly runs closer to a Western 3XL chest, around 27.0–27.5 inches pit-to-pit in this catalog.",
    faqs: [
      {
        question: "How does a MENA 4XL compare with a US 4XL?",
        answer:
          "MENA 4XL shirts in this catalog typically measure 27.0–27.5 inches pit-to-pit and 31.0–31.5 inches long. That is usually narrower and shorter than a US 4XL.",
      },
      {
        question: "Should I size up from a MENA 4XL if I wear US 4XL?",
        answer:
          "Often yes, if the brand stops at 4XL you may need the largest available size or a different regional cut. Compare your baseline pit-to-pit with the product chart.",
      },
      {
        question: "Are Gulf and North African 4XL charts the same?",
        answer:
          "They can differ by retailer and whether the garment is a local or imported cut. Use the brand measurement chart rather than the regional tag alone.",
      },
    ],
  },
  {
    slug: "latam",
    regionKey: "LATAM",
    name: "Latin America",
    shortName: "LATAM",
    heroTitle: "LATAM 4XL & XXXXL Size Guide (2027)",
    metaDescription:
      "Compare Latin American 4XL shirt measurements for 2027. LATAM 4XL charts often run narrower and shorter than US 4XL.",
    summary:
      "Latin American 4XL charts often run narrower and shorter than US 4XL. Department-store and basics labels in this catalog cluster around 27–28 inches pit-to-pit.",
    typicalPtpRange: "27.0–28.0 in",
    typicalLengthRange: "31.0–32.0 in",
    fitNote:
      "LATAM 4XL often runs narrower and shorter than US 4XL. Expect about 27–28 inches pit-to-pit on many regional basics.",
    faqs: [
      {
        question: "Is a Latin American 4XL the same as a US 4XL?",
        answer:
          "Usually no. LATAM 4XL shirts in this catalog typically measure 27.0–28.0 inches pit-to-pit and 31.0–32.0 inches long, which is closer to a smaller Western chest.",
      },
      {
        question: "Do Mexican and Brazilian 4XL charts match?",
        answer:
          "They can be similar on basics, but each brand still publishes its own cut. Compare the product chart pit-to-pit and length before ordering across countries.",
      },
      {
        question: "What should a US 4XL shopper check on a LATAM 4XL shirt?",
        answer:
          "Check pit-to-pit first. A 27–28 inch LATAM 4XL chest can feel snug if your baseline shirt is near 29–30 inches. Length is the second check.",
      },
    ],
  },
];

export function getAllRegionSlugs(): string[] {
  return REGIONS.map((region) => region.slug);
}

export function getRegionBySlug(slug: string): RegionMeta | undefined {
  return REGIONS.find((region) => region.slug === slug);
}

export function getRegionByKey(regionKey: BrandRegion): RegionMeta | undefined {
  return REGIONS.find((region) => region.regionKey === regionKey);
}

export function getBrandsByRegion(regionKey: BrandSpec["region"]): BrandSpec[] {
  return BRANDS.filter((brand) => brand.region === regionKey);
}

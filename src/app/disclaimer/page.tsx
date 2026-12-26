import type { Metadata } from "next";
import { TrustPage, TrustSection } from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "Disclaimer — XXXXL Size 2027",
  description:
    "XXXXL Size 2027 publishes approximate 4XL brand measurements. Verify official retailer charts before ordering. Brand names belong to their owners.",
  alternates: {
    canonical: "https://xxxxlsize2027.com/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <TrustPage eyebrow="Legal" title="Disclaimer">
      <TrustSection title="Approximate Reference Specs">
        <p>
          All 4XL, 4XB, 4XT, and XXXXL measurements across global brands on this
          site are general reference estimates derived from publicly available
          sizing guidelines and community feedback. Actual garments can vary by
          manufacturing batch, dye lot, wash shrinkage, and year.
        </p>
      </TrustSection>

      <TrustSection title="Verify Before Buying">
        <p>
          Always double-check the official retailer&apos;s product page
          measurement chart before placing an order. The calculator and brand
          comparison pages are planning tools, not a guarantee of fit.
        </p>
      </TrustSection>

      <TrustSection title="No Trademark Affiliation">
        <p>
          All brand names, including Carhartt, Gildan, Uniqlo, Next, H&amp;M,
          Khaadi, and every other label shown on this site, belong to their
          respective owners. XXXXL Size 2027 is an independent sizing reference
          tool with no official affiliation or endorsement from those brands.
        </p>
      </TrustSection>

      <TrustSection title="Affiliate Disclosure">
        <p>
          Some outbound product or brand links may be affiliate links. If you
          buy through those links, XXXXL Size 2027 may earn a small commission
          at no extra cost to you.
        </p>
      </TrustSection>
    </TrustPage>
  );
}

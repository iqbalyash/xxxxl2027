import type { Metadata } from "next";
import { TrustPage, TrustSection } from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "About XXXXL Size 2027 — Our Measurement Methodology",
  description:
    "Learn how XXXXL Size 2027 compares body and flat-lay 4XL shirt measurements across US, UK/EU, South Asia, East Asia, ANZ, MENA, and LATAM cuts.",
  alternates: {
    canonical: "https://xxxxlsize2027.com/about",
  },
};

export default function AboutPage() {
  return (
    <TrustPage
      eyebrow="About XXXXL Size 2027"
      title="Our Measurement Methodology"
    >
      <p className="text-sm text-slate-400">
        Last Updated: December 2026 (2027 Sizing Standards)
      </p>

      <TrustSection title="Mission">
        <p>
          XXXXL Size 2027 was built to solve inconsistent global 4XL and XXXXL
          sizing. Shoppers often see the same tag on shirts that fit like
          different sizes. The site gives you an instant, free dual-mode engine:
          measure your body or a plain shirt you already own, then compare that
          baseline with published 4XL, 4XB, and 4XT garment specs.
        </p>
      </TrustSection>

      <TrustSection title="Methodology">
        <p>
          Flat-lay pit-to-pit is the core chest measurement. Lay the shirt flat
          and measure one inch below the armhole, seam to seam. Front length
          runs from the high shoulder point to the hem. Shoulder width is seam
          to seam across the back. In body mode, chest circumference converts to
          an equivalent pit-to-pit with half the chest plus ease for the chosen
          fit preference and fabric.
        </p>
        <p>
          Fabric shrinkage is estimated from the garment type. 100% cotton tees
          commonly lose about 3–5% length after the first wash, so the
          calculator can add a length allowance when that option is on. Blend
          and athletic fabrics use smaller published shrinkage figures from each
          brand record.
        </p>
        <p>
          Regional cut differences matter. US 4XL shirts often run wider and
          longer. UK/EU, South Asia, East Asia, ANZ, MENA, and LATAM charts
          frequently sit closer to a smaller Western chest. The matrix and brand
          pages keep those regional labels visible so two 4XL tags are not
          treated as the same shirt.
        </p>
      </TrustSection>

      <TrustSection title="No Login / Privacy-First Design">
        <p>
          XXXXL Size 2027 does not require an account. Saved measurements, Fit
          Cards, and community fit votes stay locally in your browser through
          <code className="mx-1 rounded bg-[#0B0F19] px-1.5 py-0.5 text-sm text-slate-200">
            localStorage
          </code>
          . Clearing site data in the browser removes those saved values.
        </p>
      </TrustSection>

      <TrustSection title="Contact / Feedback">
        <p>
          To report an updated brand measurement or a chart that no longer
          matches a current garment, email{" "}
          <a
            href="mailto:contact@xxxxlsize2027.com"
            className="text-[#10B981] hover:text-emerald-300"
          >
            contact@xxxxlsize2027.com
          </a>
          . Include the brand, model, tag size, and the flat-lay numbers you
          measured.
        </p>
      </TrustSection>
    </TrustPage>
  );
}

import type { Metadata } from "next";
import { TrustPage } from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "Page Not Found — XXXXL Size 2027",
  description:
    "This XXXXL Size 2027 page does not exist. Return to the 4XL fit calculator to compare shirt and body measurements.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <TrustPage eyebrow="XXXXL Size 2027" title="Page Not Found">
      <p>
        That URL is not a published 4XL brand, region hub, or site page. Use the
        fit calculator to measure a shirt or your body, then open a brand or
        region page from the comparison matrix.
      </p>
    </TrustPage>
  );
}

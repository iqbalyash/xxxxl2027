import type { Metadata } from "next";
import { TrustPage, TrustSection } from "@/components/TrustPage";

export const metadata: Metadata = {
  title: "Privacy Policy — XXXXL Size 2027",
  description:
    "XXXXL Size 2027 stores calculator measurements in your browser. Read how local storage, share links, cookies, analytics, and ads are handled.",
  alternates: {
    canonical: "https://xxxxlsize2027.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <TrustPage eyebrow="Legal" title="Privacy Policy">
      <p>Effective date: December 2026, covering 2027 operations.</p>

      <TrustSection title="Local Storage Only">
        <p>
          Body and shirt measurements entered into the calculator, saved Fit
          Cards, and community fit votes are stored locally in your browser via
          <code className="mx-1 rounded bg-[#0B0F19] px-1.5 py-0.5 text-sm text-slate-200">
            localStorage
          </code>
          . They are not uploaded to a central user database. XXXXL Size 2027
          does not require an account or login.
        </p>
      </TrustSection>

      <TrustSection title="URL Share Links">
        <p>
          When you click Copy Share Link, the current measurements are encoded
          in the URL query parameters. That link works only if you choose to
          share it. Anyone who opens the shared URL can see the encoded values
          in the address bar.
        </p>
      </TrustSection>

      <TrustSection title="Cookies, Analytics & Advertising">
        <p>
          The site may use essential cookies needed to operate the pages, basic
          traffic analytics to understand aggregate visits, and third-party
          advertising networks such as Google AdSense. Those networks may use
          cookies to serve relevant ads.
        </p>
        <p>
          You can manage cookie preferences in your browser settings. You can
          also review or change personalized ad choices in{" "}
          <a
            href="https://adssettings.google.com"
            className="text-[#10B981] hover:text-emerald-300"
            rel="noreferrer"
            target="_blank"
          >
            Google&apos;s Ads Settings
          </a>
          .
        </p>
      </TrustSection>

      <TrustSection title="Third-Party Links">
        <p>
          Brand pages and the comparison matrix may link to retailer websites.
          Those outbound sites have their own privacy policies, and XXXXL Size
          2027 does not control how they collect or use data.
        </p>
      </TrustSection>

      <TrustSection title="Contact">
        <p>
          Privacy questions can be sent to{" "}
          <a
            href="mailto:contact@xxxxlsize2027.com"
            className="text-[#10B981] hover:text-emerald-300"
          >
            contact@xxxxlsize2027.com
          </a>
          .
        </p>
      </TrustSection>
    </TrustPage>
  );
}

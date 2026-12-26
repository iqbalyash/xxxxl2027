import { FitDashboard } from "@/components/FitDashboard";
import { HomepageGuide } from "@/components/HomepageGuide";
import { faqJsonLd, HOMEPAGE_JSON_LD } from "@/lib/homepageSeo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOMEPAGE_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <FitDashboard
        hero={
          <section className="border-b border-line bg-canvas">
            <div className="mx-auto max-w-[1440px] px-4 py-4 lg:px-6">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                XXXXL Size 2027: True 4XL Shirt &amp; Body Fit Calculator
              </h1>
              <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300 sm:text-base">
                Measure your body or a plain shirt once and compare chest, waist,
                shoulder, and length specs across 60+ global 4XL brands.
              </p>
            </div>
          </section>
        }
      />
      <HomepageGuide />
    </>
  );
}

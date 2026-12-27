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
                XXXXL Size 2027: True 4XL Fit Calculator, Size Chart &amp;
                International Guide
              </h1>
              <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-300 sm:text-base">
                Measure your body or a plain shirt once and compare chest, waist,
                shoulder, and length specs across 60+ global 4XL brands. Because a
                tag reading XXXXL or 4XL size 2027 can vary by 4 to 6 inches
                across US, UK/EU, South Asian, and East Asian labels—with a US
                4XL typically measuring around 28–30 inches pit-to-pit and 32–34
                inches long—finding your true fit shouldn't be a guessing game.
                Whether you're buying a plain everyday t-shirt, heavyweight
                workwear, or athletic wear, this interactive calculator and
                complete 2027 sizing guide covers 4XL, 4XB, and 4XT proportions,
                fabric shrinkage, and regional cuts so you can match your
                baseline before buying online.
              </p>
            </div>
          </section>
        }
      />
      <HomepageGuide />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RegionBrandGrid } from "@/components/RegionBrandGrid";
import {
  getAllRegionSlugs,
  getBrandsByRegion,
  getRegionBySlug,
  REGIONS,
  type RegionMeta,
} from "@/data/regions";

const SITE_URL = "https://xxxxlsize2027.com";

export function generateStaticParams() {
  return getAllRegionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  if (!region) {
    notFound();
  }

  const title = `${region.name} 4XL & XXXXL Size Guide 2027 — Global Brand Comparison`;
  const url = `${SITE_URL}/region/${region.slug}`;

  return {
    title,
    description: region.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: region.metaDescription,
      url,
      type: "website",
    },
  };
}

export default function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <RegionPageHeader />
      <Suspense fallback={<RegionPageFallback />}>
        <RegionArticle params={params} />
      </Suspense>
    </div>
  );
}

async function RegionArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);

  if (!region) {
    notFound();
  }

  const brands = getBrandsByRegion(region.regionKey);
  const jsonLd = regionJsonLd(region);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li>
              <Link href="/#brand-matrix" className="hover:text-white">
                Global 4XL 2027 Sizing
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li className="text-slate-200">{region.name}</li>
          </ol>
        </nav>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#10B981]">
          {region.shortName} regional hub
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {region.name} 4XL &amp; XXXXL Size Guide (2027)
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
          {region.summary}
        </p>

        <section className="mt-8 overflow-x-auto rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
          <table className="min-w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              {region.name} 4XL typical pit-to-pit, front length, brand count,
              and fit verdict for 2027
            </caption>
            <thead>
              <tr className="border-b border-[#1F2937] text-slate-400">
                <th scope="col" className="px-3 py-2 font-medium">
                  Measure
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  2027 reference
                </th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              <tr className="border-b border-[#1F2937]">
                <th scope="row" className="px-3 py-3 font-medium text-white">
                  Typical flat-lay pit-to-pit
                </th>
                <td className="px-3 py-3">{region.typicalPtpRange}</td>
              </tr>
              <tr className="border-b border-[#1F2937]">
                <th scope="row" className="px-3 py-3 font-medium text-white">
                  Typical front length
                </th>
                <td className="px-3 py-3">{region.typicalLengthRange}</td>
              </tr>
              <tr className="border-b border-[#1F2937]">
                <th scope="row" className="px-3 py-3 font-medium text-white">
                  Brands tracked in this region
                </th>
                <td className="px-3 py-3">{brands.length}</td>
              </tr>
              <tr>
                <th scope="row" className="px-3 py-3 font-medium text-white">
                  Quick fit verdict
                </th>
                <td className="px-3 py-3">{region.fitNote}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <nav
          aria-label="Browse other regions"
          className="mt-8 flex flex-wrap gap-2"
        >
          {REGIONS.map((item) => {
            const active = item.slug === region.slug;
            return (
              <Link
                key={item.slug}
                href={`/region/${item.slug}`}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#10B981] bg-[#10B981] text-[#0B0F19]"
                    : "border-[#1F2937] bg-[#111827] text-slate-200 hover:border-slate-500"
                }`}
              >
                {item.shortName}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8">
          <RegionBrandGrid brands={brands} />
        </div>

        <section className="mt-8 rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">
            {region.name} 4XL FAQ
          </h2>
          <div className="mt-4 space-y-3">
            {region.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-[#1F2937] bg-[#0B0F19] px-4 py-3"
              >
                <summary className="cursor-pointer text-sm font-semibold text-white">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

function regionJsonLd(region: RegionMeta) {
  const url = `${SITE_URL}/region/${region.slug}`;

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
            name: region.name,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: region.faqs.map((faq) => ({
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

function RegionPageHeader() {
  return (
    <header className="border-b border-[#1F2937] bg-[#0B0F19]/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-sm font-semibold text-white">
          XXXXL Size 2027
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-[#1F2937] bg-[#111827] px-3 py-2 text-sm text-slate-200"
        >
          Open calculator
        </Link>
      </div>
    </header>
  );
}

function RegionPageFallback() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="h-4 w-64 rounded bg-[#1F2937]" />
      <div className="mt-6 h-10 w-full max-w-xl rounded bg-[#1F2937]" />
      <div className="mt-8 h-48 rounded-3xl border border-[#1F2937] bg-[#111827]" />
    </main>
  );
}

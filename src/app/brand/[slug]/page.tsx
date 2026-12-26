import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BrandPageComparator } from "@/components/BrandPageComparator";
import {
  getAllBrandSlugs,
  getBrandBySlug,
  getClosestBrandTwins,
} from "@/data/brands";
import { getRegionByKey } from "@/data/regions";
import {
  brandCanonicalUrl,
  brandFaqs,
  brandJsonLd,
  brandPageDescription,
  brandPageTitle,
  brandTldr,
  inchesToCm,
  shrinkageContext,
  usFourXlContext,
} from "@/lib/brandSeo";
import { FABRIC_LABELS } from "@/lib/constants";

export function generateStaticParams() {
  return getAllBrandSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const title = brandPageTitle(brand);
  const description = brandPageDescription(brand);
  const url = brandCanonicalUrl(brand);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
    },
  };
}

export default function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <BrandPageHeader />
      <Suspense fallback={<BrandPageFallback />}>
        <BrandArticle params={params} />
      </Suspense>
    </div>
  );
}

async function BrandArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const twins = getClosestBrandTwins(brand);
  const faqs = brandFaqs(brand);
  const jsonLd = brandJsonLd(brand);
  const regionHub = getRegionByKey(brand.region);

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
            <li>
              {regionHub ? (
                <Link
                  href={`/region/${regionHub.slug}`}
                  className="hover:text-white"
                >
                  {brand.region}
                </Link>
              ) : (
                brand.region
              )}
            </li>
            <li aria-hidden="true">&gt;</li>
            <li className="text-slate-200">
              {brand.brandName} {brand.tagSize}
            </li>
          </ol>
        </nav>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          {regionHub ? (
            <Link
              href={`/region/${regionHub.slug}`}
              className="text-[#10B981] hover:text-emerald-300"
            >
              {brand.region}
            </Link>
          ) : (
            brand.region
          )}{" "}
          · {brand.fitCut} cut
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {brand.brandName} {brand.modelName} — {brand.tagSize} Size Guide (2027)
        </h1>
        <p className="mt-4 max-w-3xl rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 px-4 py-3 text-sm leading-6 text-slate-100">
          {brandTldr(brand)}
        </p>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
          Flat-lay {brand.tagSize} specs for {brand.brandName} {brand.modelName},
          compared with your saved baseline and the closest global twins.
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Estimated general reference spec — verify with the official retailer
          chart before ordering.
        </p>

        <section className="mt-8 rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">Quick specs</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                {brand.brandName} {brand.modelName} {brand.tagSize} flat-lay
                measurements, cut, fabric, and wash shrinkage
              </caption>
              <thead>
                <tr className="border-b border-[#1F2937] text-slate-400">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Spec
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    2027 reference
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-200">
                <tr className="border-b border-[#1F2937]">
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Pit-to-pit
                  </th>
                  <td className="px-3 py-3">
                    {brand.ptpInches.toFixed(1)} in ·{" "}
                    {inchesToCm(brand.ptpInches).toFixed(1)} cm
                  </td>
                </tr>
                <tr className="border-b border-[#1F2937]">
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Front length
                  </th>
                  <td className="px-3 py-3">
                    {brand.lengthInches.toFixed(1)} in ·{" "}
                    {inchesToCm(brand.lengthInches).toFixed(1)} cm
                  </td>
                </tr>
                <tr className="border-b border-[#1F2937]">
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Shoulder width
                  </th>
                  <td className="px-3 py-3">
                    {brand.shoulderInches.toFixed(1)} in ·{" "}
                    {inchesToCm(brand.shoulderInches).toFixed(1)} cm
                  </td>
                </tr>
                <tr className="border-b border-[#1F2937]">
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Fit cut
                  </th>
                  <td className="px-3 py-3">{brand.fitCut}</td>
                </tr>
                <tr className="border-b border-[#1F2937]">
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Fabric type
                  </th>
                  <td className="px-3 py-3">
                    {FABRIC_LABELS[brand.fabricType]}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-3 py-3 font-medium text-white">
                    Wash shrinkage
                  </th>
                  <td className="px-3 py-3">{brand.shrinkagePct}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-8">
          <BrandPageComparator brand={brand} />
        </div>

        <section className="mt-8 rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">
            Regional context and shrinkage
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {usFourXlContext(brand)}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            {shrinkageContext(brand)}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-white">
            Exact Twin Alternatives
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            These three global shirts sit closest to {brand.brandName}{" "}
            {brand.modelName} on flat-lay pit-to-pit and length.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {twins.map((twin) => (
              <Link
                key={twin.id}
                href={`/brand/${twin.slug}`}
                className="rounded-2xl border border-[#1F2937] bg-[#111827] p-4 transition hover:border-exact/50"
              >
                <p className="font-semibold text-white">
                  {twin.brandName} {twin.tagSize}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {twin.modelName} · {twin.region}
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  {twin.ptpInches.toFixed(1)}&quot; pit-to-pit ·{" "}
                  {twin.lengthInches.toFixed(1)}&quot; length
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">
            {brand.brandName} {brand.tagSize} FAQ
          </h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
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

function BrandPageHeader() {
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

function BrandPageFallback() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="h-4 w-64 rounded bg-[#1F2937]" />
      <div className="mt-6 h-10 w-full max-w-xl rounded bg-[#1F2937]" />
      <div className="mt-8 h-48 rounded-3xl border border-[#1F2937] bg-[#111827]" />
    </main>
  );
}

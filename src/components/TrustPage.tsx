import Link from "next/link";
import type { ReactNode } from "react";

export function TrustPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#0B0F19] text-white">
      <article className="mx-auto max-w-4xl px-4 py-12">
        <BackToCalculator />
        <div className="mt-8 rounded-3xl border border-[#1F2937] bg-[#111827] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#10B981]">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-300 sm:text-base">
            {children}
          </div>
        </div>
        <div className="mt-8">
          <BackToCalculator />
        </div>
      </article>
    </div>
  );
}

export function TrustSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-[#1F2937] pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function BackToCalculator() {
  return (
    <Link
      href="/"
      className="inline-flex text-sm font-medium text-[#10B981] hover:text-emerald-300"
    >
      Back to Fit Calculator
    </Link>
  );
}

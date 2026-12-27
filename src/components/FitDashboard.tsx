"use client";

import { useState, type ReactNode } from "react";
import { BrandMatrix } from "@/components/BrandMatrix";
import { FitCardModal } from "@/components/FitCardModal";
import { FitResultsPanel } from "@/components/FitResultsPanel";
import { FitStoreHydration } from "@/components/FitStoreHydration";
import { MeasurementPanel } from "@/components/MeasurementPanel";
import { MobileResultBar } from "@/components/MobileResultBar";
import { ShirtOverlay } from "@/components/ShirtOverlay";
import { TopBar } from "@/components/TopBar";

const STEPS = [
  { id: 0, title: "Measure", detail: "Body or plain shirt inputs" },
  { id: 1, title: "Fit setup", detail: "Preference, fabric, shrinkage" },
  { id: 2, title: "Results", detail: "4XL match, flags, and ease" },
] as const;

export function FitDashboard({ hero }: { hero?: ReactNode }) {
  return (
    <FitStoreHydration>
      <DashboardShell hero={hero} />
    </FitStoreHydration>
  );
}

function DashboardShell({ hero }: { hero?: ReactNode }) {
  const [step, setStep] = useState(0);

  return (
    <div className="bg-canvas pb-24 text-white md:pb-0">
      <TopBar />
      {hero}
      <main className="mx-auto w-full min-w-0 max-w-[1440px] overflow-x-hidden px-4 py-5 lg:px-6">
        <div className="hidden gap-5 lg:grid lg:grid-cols-[42%_58%]">
          <MeasurementPanel />
          <div className="space-y-5">
            <ShirtOverlay overlayId="shirt-overlay" />
            <FitResultsPanel />
          </div>
        </div>
        <div className="w-full min-w-0 max-w-full lg:hidden">
          <ol className="w-full min-w-0 max-w-full space-y-3">
            {STEPS.map((item) => {
              const active = step === item.id;
              const complete = step > item.id;
              return (
                <li key={item.id} className="relative min-w-0 max-w-full pl-9">
                  <span
                    className={`absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      active || complete
                        ? "bg-exact text-canvas"
                        : "border border-line bg-card text-slate-400"
                    }`}
                  >
                    {item.id + 1}
                  </span>
                  {item.id < STEPS.length - 1 ? (
                    <span className="absolute left-[11px] top-8 h-[calc(100%-8px)] w-px bg-line" />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setStep(item.id)}
                    className="mb-3 w-full text-left"
                  >
                    <p
                      className={`text-sm font-semibold ${
                        active ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </button>
                  {active ? (
                    <div className="w-full min-w-0 max-w-full pb-2">
                      {item.id === 0 ? (
                        <MeasurementPanel section="measure" headingAs="p" />
                      ) : null}
                      {item.id === 1 ? <MeasurementPanel section="prefs" /> : null}
                      {item.id === 2 ? <FitResultsPanel /> : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              className="flex-1 rounded-xl border border-line bg-card px-4 py-3 text-sm disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              disabled={step === STEPS.length - 1}
              onClick={() =>
                setStep((value) => Math.min(STEPS.length - 1, value + 1))
              }
              className="flex-1 rounded-xl bg-exact px-4 py-3 text-sm font-semibold text-canvas disabled:opacity-40"
            >
              Next
            </button>
          </div>

          <div className="mt-5">
            <ShirtOverlay overlayId="shirt-overlay-mobile" headingAs="p" />
          </div>
        </div>
        <BrandMatrix />
      </main>
      <FitCardModal />
      <MobileResultBar />
    </div>
  );
}

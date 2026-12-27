"use client";

import { useFitComputation } from "@/hooks/useFitComputation";
import { useOverlayBrand } from "@/hooks/useOverlayBrand";
import { EXACT_LENGTH_IN, EXACT_WIDTH_IN } from "@/lib/fitMatcher";
import { deciMmToInches, formatMeasurement, inchesToDeciMm } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

const VIEW_W = 360;
const VIEW_H = 420;
const MAX_PTP_IN = 36;
const MAX_LEN_IN = 40;

export function ShirtOverlay({
  overlayId,
  lockedBrandId,
  headingAs = "h2",
}: {
  overlayId: string;
  lockedBrandId?: string;
  headingAs?: "h2" | "p";
}) {
  const unit = useFitStore((state) => state.unit);
  const applyShrinkage = useFitStore((state) => state.applyShrinkage);
  const computation = useFitComputation();
  const overlay = useOverlayBrand(lockedBrandId);

  const baselinePtpIn = deciMmToInches(computation.equivalentPtp);
  const baselineLenIn = deciMmToInches(computation.targetLength);
  const brandPtpIn = overlay?.brand.ptpInches ?? baselinePtpIn;
  const brandLenIn = overlay?.brand.lengthInches ?? baselineLenIn;
  const brandShrinkPct = overlay?.brand.shrinkagePct ?? 4;
  const washedLenIn = brandLenIn * (1 - brandShrinkPct / 100);

  const baseline = shirtGeometry(baselinePtpIn, baselineLenIn);
  const brand = shirtGeometry(brandPtpIn, brandLenIn);
  const washed = shirtGeometry(brandPtpIn, washedLenIn);

  const deltaWidth = overlay ? deciMmToInches(overlay.deltaWidth) : 0;
  const deltaLength = overlay ? deciMmToInches(overlay.deltaLength) : 0;
  const chestFits = Math.abs(deltaWidth) <= EXACT_WIDTH_IN;
  const lengthShort = deltaLength < -EXACT_LENGTH_IN;
  const brandStroke =
    overlay?.status === "snug" || lengthShort
      ? "#F59E0B"
      : "#3B82F6";

  return (
    <section
      id={overlayId}
      data-shirt-overlay=""
      className="frost-card scroll-mt-24 rounded-3xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Live shirt overlay
          </p>
          {headingAs === "h2" ? (
            <h2 className="mt-1 text-xl font-semibold text-white">
              Baseline vs Selected Brand — 2027 Fit Overlay
            </h2>
          ) : (
            <p className="mt-1 text-xl font-semibold text-white">
              Baseline vs Selected Brand — 2027 Fit Overlay
            </p>
          )}
        </div>
        {overlay ? (
          <p className="text-sm text-slate-300">
            {overlay.brand.brandName} {overlay.brand.tagSize}
          </p>
        ) : null}
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-line bg-canvas/70">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="mx-auto h-[360px] w-full max-w-[360px]"
          role="img"
          aria-label="Scaled shirt overlay comparing your baseline with the selected brand"
        >
          <ShirtShape
            geometry={baseline}
            stroke="#F8FAFC"
            fill="rgba(16,185,129,0.08)"
            dashed={false}
            strokeWidth={4.2}
          />
          <ShirtShape
            geometry={baseline}
            stroke="#10B981"
            fill="transparent"
            dashed={false}
            strokeWidth={2.2}
          />
          {overlay ? (
            <ShirtShape
              geometry={brand}
              stroke={brandStroke}
              fill="transparent"
              dashed
              strokeWidth={2.4}
            />
          ) : null}
          {applyShrinkage && overlay ? (
            <g className="hem-preview">
              <line
                x1={washed.left + 8}
                x2={washed.right - 8}
                y1={washed.hem}
                y2={washed.hem}
                stroke="#F8FAFC"
                strokeDasharray="5 5"
                strokeWidth="1.8"
                opacity="0.9"
              />
              <text
                x={washed.cx}
                y={Math.min(washed.hem + 16, VIEW_H - 8)}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="10"
              >
                Washed hem
              </text>
            </g>
          ) : null}

          <Callout
            x={18}
            y={28}
            label={`Δ Width: ${formatSigned(deltaWidth, unit)}`}
            fill="#10B981"
          />
          <Callout
            x={VIEW_W - 18}
            y={28}
            label={`Δ Length: ${formatSigned(deltaLength, unit)}`}
            fill="#F8FAFC"
            anchor="end"
          />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
        <span className="rounded-full border border-exact/40 px-2 py-1 text-exact">
          Solid: your baseline {formatMeasurement(computation.equivalentPtp, unit)} ×{" "}
          {formatMeasurement(computation.targetLength, unit)}
        </span>
        {overlay ? (
          <span
            className="rounded-full border px-2 py-1"
            style={{ borderColor: brandStroke, color: brandStroke }}
          >
            Dashed: {overlay.brand.brandName}
          </span>
        ) : null}
        {applyShrinkage && overlay ? (
          <span className="rounded-full border border-line px-2 py-1">
            Inner hem after ~{brandShrinkPct}% wash:{" "}
            {formatMeasurement(
              inchesToDeciMm(overlay.brand.lengthInches * (1 - brandShrinkPct / 100)),
              unit,
            )}
          </span>
        ) : null}
      </div>

      {chestFits && lengthShort ? (
        <p className="mt-3 rounded-xl border border-snug/40 bg-snug/10 px-3 py-2 text-sm font-medium text-snug">
          Chest fits, try 4XT for length
        </p>
      ) : lengthShort ? (
        <p className="mt-3 rounded-xl border border-snug/40 bg-snug/10 px-3 py-2 text-sm font-medium text-snug">
          Length falls short of your baseline
        </p>
      ) : null}
    </section>
  );
}

function Callout({
  x,
  y,
  label,
  fill,
  anchor = "start",
}: {
  x: number;
  y: number;
  label: string;
  fill: string;
  anchor?: "start" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={fill}
      fontSize="12"
      fontWeight="700"
    >
      {label}
    </text>
  );
}

function ShirtShape({
  geometry,
  stroke,
  fill,
  dashed,
  strokeWidth,
}: {
  geometry: ShirtGeometry;
  stroke: string;
  fill: string;
  dashed: boolean;
  strokeWidth: number;
}) {
  return (
    <path
      d={shirtPath(geometry)}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeDasharray={dashed ? "7 6" : undefined}
      className="shirt-silhouette"
    />
  );
}

interface ShirtGeometry {
  cx: number;
  top: number;
  left: number;
  right: number;
  hem: number;
  neck: number;
  sleeveDrop: number;
}

function shirtGeometry(ptpIn: number, lengthIn: number): ShirtGeometry {
  const width = (Math.max(ptpIn, 16) / MAX_PTP_IN) * 220;
  const length = (Math.max(lengthIn, 18) / MAX_LEN_IN) * 280;
  const cx = VIEW_W / 2;
  const top = 52;
  return {
    cx,
    top,
    left: cx - width / 2,
    right: cx + width / 2,
    hem: top + length,
    neck: Math.max(18, width * 0.16),
    sleeveDrop: Math.max(28, length * 0.18),
  };
}

function shirtPath(geometry: ShirtGeometry): string {
  const { cx, top, left, right, hem, neck, sleeveDrop } = geometry;
  const shoulderY = top + 16;
  const sleeveOut = 28;
  return [
    `M ${cx - neck} ${top + 10}`,
    `Q ${cx} ${top + 28} ${cx + neck} ${top + 10}`,
    `L ${right - 8} ${shoulderY}`,
    `L ${right + sleeveOut} ${shoulderY + 18}`,
    `L ${right + 8} ${shoulderY + sleeveDrop}`,
    `L ${right} ${shoulderY + sleeveDrop - 6}`,
    `L ${right} ${hem}`,
    `L ${left} ${hem}`,
    `L ${left} ${shoulderY + sleeveDrop - 6}`,
    `L ${left - 8} ${shoulderY + sleeveDrop}`,
    `L ${left - sleeveOut} ${shoulderY + 18}`,
    `L ${left + 8} ${shoulderY}`,
    "Z",
  ].join(" ");
}

function formatSigned(inches: number, unit: "in" | "cm"): string {
  const value = unit === "in" ? inches : Math.round(inches * 2.54 * 10) / 10;
  const suffix = unit === "in" ? '"' : " cm";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}${suffix}`;
}

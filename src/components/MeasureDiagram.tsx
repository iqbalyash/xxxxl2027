import type { MeasureMode, MeasurementKey } from "@/lib/types";

interface MeasureDiagramProps {
  mode: MeasureMode;
  field: MeasurementKey;
  active?: boolean;
  className?: string;
}

export function MeasureDiagram({
  mode,
  field,
  active = false,
  className = "",
}: MeasureDiagramProps) {
  const stroke = active ? "#10B981" : "#64748B";
  const accent = active ? "#34D399" : "#94A3B8";

  return (
    <svg
      viewBox="0 0 88 88"
      className={`h-12 w-12 shrink-0 sm:h-16 sm:w-16 ${className}`.trim()}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="86"
        height="86"
        rx="14"
        fill="#0B0F19"
        stroke={active ? "#10B981" : "#1F2937"}
      />
      {mode === "shirt" ? (
        <ShirtGlyph field={field} stroke={stroke} accent={accent} />
      ) : (
        <BodyGlyph field={field} stroke={stroke} accent={accent} />
      )}
    </svg>
  );
}

function ShirtGlyph({
  field,
  stroke,
  accent,
}: {
  field: MeasurementKey;
  stroke: string;
  accent: string;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M28 24 L36 20 H52 L60 24 L70 32 L62 38 V70 H26 V38 L18 32 Z"
        stroke={stroke}
        strokeWidth="1.8"
      />
      {field === "chestOrPtp" ? (
        <>
          <path d="M26 42 H62" stroke={accent} strokeWidth="2.2" />
          <circle cx="26" cy="42" r="2.2" fill={accent} />
          <circle cx="62" cy="42" r="2.2" fill={accent} />
        </>
      ) : null}
      {field === "frontLength" ? (
        <>
          <path d="M44 22 V70" stroke={accent} strokeWidth="2.2" />
          <circle cx="44" cy="22" r="2.2" fill={accent} />
          <circle cx="44" cy="70" r="2.2" fill={accent} />
        </>
      ) : null}
      {field === "shoulderWidth" ? (
        <>
          <path d="M28 24 H60" stroke={accent} strokeWidth="2.2" />
          <circle cx="28" cy="24" r="2.2" fill={accent} />
          <circle cx="60" cy="24" r="2.2" fill={accent} />
        </>
      ) : null}
      {field === "waistBelly" ? (
        <>
          <path d="M26 58 H62" stroke={accent} strokeWidth="2.2" />
          <circle cx="26" cy="58" r="2.2" fill={accent} />
          <circle cx="62" cy="58" r="2.2" fill={accent} />
        </>
      ) : null}
    </g>
  );
}

function BodyGlyph({
  field,
  stroke,
  accent,
}: {
  field: MeasurementKey;
  stroke: string;
  accent: string;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="44" cy="18" r="7" stroke={stroke} strokeWidth="1.8" />
      <path
        d="M30 32 C30 28 36 26 44 26 C52 26 58 28 58 32 L62 48 C62 54 56 58 56 58 L54 74 H34 L32 58 C32 58 26 54 26 48 Z"
        stroke={stroke}
        strokeWidth="1.8"
      />
      {field === "chestOrPtp" ? (
        <ellipse cx="44" cy="40" rx="16" ry="6" stroke={accent} strokeWidth="2.2" />
      ) : null}
      {field === "frontLength" ? (
        <>
          <path d="M44 26 V74" stroke={accent} strokeWidth="2.2" />
          <circle cx="44" cy="26" r="2.2" fill={accent} />
          <circle cx="44" cy="74" r="2.2" fill={accent} />
        </>
      ) : null}
      {field === "shoulderWidth" ? (
        <>
          <path d="M30 32 H58" stroke={accent} strokeWidth="2.2" />
          <circle cx="30" cy="32" r="2.2" fill={accent} />
          <circle cx="58" cy="32" r="2.2" fill={accent} />
        </>
      ) : null}
      {field === "waistBelly" ? (
        <ellipse cx="44" cy="54" rx="15" ry="6" stroke={accent} strokeWidth="2.2" />
      ) : null}
    </g>
  );
}

"use client";

import { useState } from "react";

const PARTIAL_DECIMAL = /^\d*\.?\d*$/;

interface NumericSliderInputProps {
  id: string;
  label: string;
  hint: string;
  diagramCaption: string;
  displayValue: number;
  min: number;
  max: number;
  unitLabel: string;
  sliderValue: number;
  sliderMin: number;
  sliderMax: number;
  onCommitDisplay: (value: number) => void;
  onSliderChange: (value: number) => void;
  onFocus?: () => void;
}

export function NumericSliderInput({
  id,
  label,
  hint,
  diagramCaption,
  displayValue,
  min,
  max,
  unitLabel,
  sliderValue,
  sliderMin,
  sliderMax,
  onCommitDisplay,
  onSliderChange,
  onFocus,
}: NumericSliderInputProps) {
  const [draft, setDraft] = useState(() => formatDraft(displayValue));
  const [isFocused, setIsFocused] = useState(false);
  const [syncedDisplay, setSyncedDisplay] = useState(displayValue);
  const formattedDisplay = formatDraft(displayValue);

  if (!isFocused && displayValue !== syncedDisplay) {
    setSyncedDisplay(displayValue);
    setDraft(formattedDisplay);
  }

  function commitDraft(raw: string) {
    const parsed = Number(raw);
    if (raw.trim() === "" || raw === "." || !Number.isFinite(parsed)) {
      setDraft(formattedDisplay);
      setSyncedDisplay(displayValue);
      return;
    }

    const clamped = Math.min(max, Math.max(min, parsed));
    const rounded = roundToTenth(clamped);
    onCommitDisplay(rounded);
    setDraft(formatDraft(rounded));
    setSyncedDisplay(rounded);
  }

  return (
    <>
      <div className="col-start-2 flex w-full min-w-0 max-w-full flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="min-w-0 text-sm font-medium text-white">
          {label}
        </label>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            className="fit-number h-9 w-20 shrink-0 rounded-lg border border-line bg-card px-2.5 py-1.5 text-right text-sm tabular-nums text-white outline-none focus:border-exact sm:h-10 sm:w-24 sm:text-base"
            value={draft}
            onFocus={() => {
              setIsFocused(true);
              onFocus?.();
            }}
            onChange={(event) => {
              const next = event.target.value;
              if (next !== "" && !PARTIAL_DECIMAL.test(next)) {
                return;
              }

              setIsFocused(true);
              setDraft(next);
              const parsed = Number(next);
              if (
                next !== "" &&
                next !== "." &&
                Number.isFinite(parsed) &&
                parsed >= min &&
                parsed <= max
              ) {
                onCommitDisplay(parsed);
              }
            }}
            onBlur={(event) => {
              setIsFocused(false);
              commitDraft(event.currentTarget.value);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.currentTarget.blur();
              }
            }}
          />
          <span className="w-6 shrink-0 text-xs uppercase text-slate-400">{unitLabel}</span>
        </div>
      </div>
      <p className="col-start-2 text-xs leading-5 text-slate-400">{hint}</p>
      <p className="col-start-2 text-[11px] font-medium uppercase tracking-wide text-exact/90">
        {diagramCaption}
      </p>
      <input
        type="range"
        className="fit-slider col-span-2 col-start-1 w-full sm:col-span-1 sm:col-start-2"
        min={sliderMin}
        max={sliderMax}
        step={1}
        value={sliderValue}
        onFocus={onFocus}
        onChange={(event) => onSliderChange(Number(event.target.value))}
        aria-label={`${label} slider`}
      />
    </>
  );
}

function roundToTenth(value: number): number {
  return Math.round(value * 10) / 10;
}

function formatDraft(value: number): string {
  return roundToTenth(value).toFixed(1);
}

"use client";

import { useId } from "react";
import { MeasureDiagram } from "@/components/MeasureDiagram";
import { NumericSliderInput } from "@/components/NumericSliderInput";
import { FIELD_COPY, rangesForMode } from "@/lib/constants";
import type { MeasurementKey } from "@/lib/types";
import { inchesToDeciMm, toDisplay, unitLabel } from "@/lib/units";
import { useFitStore } from "@/store/useFitStore";

interface MeasurementFieldProps {
  field: MeasurementKey;
  active: boolean;
  onFocus: () => void;
}

export function MeasurementField({
  field,
  active,
  onFocus,
}: MeasurementFieldProps) {
  const inputId = useId();
  const mode = useFitStore((state) => state.mode);
  const unit = useFitStore((state) => state.unit);
  const value = useFitStore((state) => state[field]);
  const setMeasurement = useFitStore((state) => state.setMeasurement);
  const setMeasurementFromDisplay = useFitStore(
    (state) => state.setMeasurementFromDisplay,
  );

  const copy = FIELD_COPY[mode][field];
  const range = rangesForMode(mode)[field];
  const display = toDisplay(value, unit);
  const min = toDisplay(inchesToDeciMm(range.minIn), unit);
  const max = toDisplay(inchesToDeciMm(range.maxIn), unit);

  return (
    <div
      className={`rounded-2xl border p-3 transition ${
        active ? "border-exact/70 bg-exact/5" : "border-line bg-canvas/40"
      }`}
    >
      <div className="flex items-start gap-3">
        <MeasureDiagram mode={mode} field={field} active={active} />
        <NumericSliderInput
          id={inputId}
          label={copy.label}
          hint={copy.hint}
          diagramCaption={copy.diagramCaption}
          displayValue={display}
          min={min}
          max={max}
          unitLabel={unitLabel(unit)}
          sliderValue={value}
          sliderMin={inchesToDeciMm(range.minIn)}
          sliderMax={inchesToDeciMm(range.maxIn)}
          onCommitDisplay={(next) => setMeasurementFromDisplay(field, next)}
          onSliderChange={(next) => setMeasurement(field, next)}
          onFocus={onFocus}
        />
      </div>
    </div>
  );
}

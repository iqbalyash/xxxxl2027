"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_BODY,
  DEFAULT_SHIRT,
  STORAGE_KEY,
  rangesForMode,
} from "@/lib/constants";
import type {
  DeciMm,
  FabricType,
  FitPreference,
  MeasureMode,
  MeasurementKey,
  MeasurementSet,
  Region,
  Unit,
} from "@/lib/types";
import { clamp, fromDisplay, inchesToDeciMm, toDisplay } from "@/lib/units";

export interface FitState {
  unit: Unit;
  mode: MeasureMode;
  region: Region;
  chestOrPtp: DeciMm;
  frontLength: DeciMm;
  shoulderWidth: DeciMm;
  waistBelly: DeciMm;
  fitPreference: FitPreference;
  fabricType: FabricType;
  applyShrinkage: boolean;
  bodyMeasurements: MeasurementSet;
  shirtMeasurements: MeasurementSet;
  isSaved: boolean;
  savedAt: number | null;
  fitCardOpen: boolean;
  selectedBrandId: string | null;
  hoveredBrandId: string | null;
  setUnit: (unit: Unit) => void;
  setMode: (mode: MeasureMode) => void;
  setRegion: (region: Region) => void;
  setMeasurement: (key: MeasurementKey, value: DeciMm) => void;
  setMeasurementFromDisplay: (key: MeasurementKey, displayValue: number) => void;
  setFitPreference: (fitPreference: FitPreference) => void;
  setFabricType: (fabricType: FabricType) => void;
  setApplyShrinkage: (applyShrinkage: boolean) => void;
  setFitCardOpen: (open: boolean) => void;
  setSelectedBrandId: (selectedBrandId: string | null) => void;
  setHoveredBrandId: (hoveredBrandId: string | null) => void;
  applySharedState: (shared: {
    mode?: MeasureMode;
    unit?: Unit;
    region?: Region;
    ptp?: number;
    len?: number;
    shoulder?: number;
    waist?: number;
    fit?: FitPreference;
    fabric?: FabricType;
    shrink?: boolean;
  }) => void;
  markSaved: () => void;
  resetMeasurements: () => void;
}

function activeSet(state: {
  mode: MeasureMode;
  bodyMeasurements: MeasurementSet;
  shirtMeasurements: MeasurementSet;
}): MeasurementSet {
  return state.mode === "body" ? state.bodyMeasurements : state.shirtMeasurements;
}

function withActive(
  mode: MeasureMode,
  bodyMeasurements: MeasurementSet,
  shirtMeasurements: MeasurementSet,
): Pick<
  FitState,
  | "chestOrPtp"
  | "frontLength"
  | "shoulderWidth"
  | "waistBelly"
  | "bodyMeasurements"
  | "shirtMeasurements"
> {
  const active = mode === "body" ? bodyMeasurements : shirtMeasurements;
  return {
    bodyMeasurements,
    shirtMeasurements,
    chestOrPtp: active.chestOrPtp,
    frontLength: active.frontLength,
    shoulderWidth: active.shoulderWidth,
    waistBelly: active.waistBelly,
  };
}

function clampToRange(
  mode: MeasureMode,
  key: MeasurementKey,
  value: DeciMm,
): DeciMm {
  const range = rangesForMode(mode)[key];
  return clamp(value, inchesToDeciMm(range.minIn), inchesToDeciMm(range.maxIn));
}

const initialActive = withActive("shirt", DEFAULT_BODY, DEFAULT_SHIRT);

export const useFitStore = create<FitState>()(
  persist(
    (set, get) => ({
      unit: "in",
      mode: "shirt",
      region: "all",
      ...initialActive,
      fitPreference: "regular",
      fabricType: "heavy_cotton",
      applyShrinkage: false,
      isSaved: false,
      savedAt: null,
      fitCardOpen: false,
      selectedBrandId: null,
      hoveredBrandId: null,
      setUnit: (unit) => set({ unit }),
      setMode: (mode) => {
        const state = get();
        set({
          mode,
          ...withActive(mode, state.bodyMeasurements, state.shirtMeasurements),
        });
      },
      setRegion: (region) => set({ region }),
      setMeasurement: (key, value) => {
        const state = get();
        const nextValue = clampToRange(state.mode, key, value);
        const bodyMeasurements =
          state.mode === "body"
            ? { ...state.bodyMeasurements, [key]: nextValue }
            : state.bodyMeasurements;
        const shirtMeasurements =
          state.mode === "shirt"
            ? { ...state.shirtMeasurements, [key]: nextValue }
            : state.shirtMeasurements;
        set({
          ...withActive(state.mode, bodyMeasurements, shirtMeasurements),
          isSaved: true,
          savedAt: Date.now(),
        });
      },
      setMeasurementFromDisplay: (key, displayValue) => {
        const { unit, setMeasurement } = get();
        if (!Number.isFinite(displayValue)) {
          return;
        }
        setMeasurement(key, fromDisplay(displayValue, unit));
      },
      setFitPreference: (fitPreference) =>
        set({ fitPreference, isSaved: true, savedAt: Date.now() }),
      setFabricType: (fabricType) =>
        set({
          fabricType,
          applyShrinkage:
            fabricType === "heavy_cotton" ? get().applyShrinkage : false,
          isSaved: true,
          savedAt: Date.now(),
        }),
      setApplyShrinkage: (applyShrinkage) =>
        set({ applyShrinkage, isSaved: true, savedAt: Date.now() }),
      setFitCardOpen: (fitCardOpen) => set({ fitCardOpen }),
      setSelectedBrandId: (selectedBrandId) => set({ selectedBrandId }),
      setHoveredBrandId: (hoveredBrandId) => set({ hoveredBrandId }),
      applySharedState: (shared) => {
        const state = get();
        const unit = shared.unit ?? state.unit;
        const mode = shared.mode ?? state.mode;
        const nextSet = {
          ...(mode === "body" ? state.bodyMeasurements : state.shirtMeasurements),
        };

        if (shared.ptp !== undefined) {
          nextSet.chestOrPtp = clampToRange(
            mode,
            "chestOrPtp",
            fromDisplay(shared.ptp, unit),
          );
        }
        if (shared.len !== undefined) {
          nextSet.frontLength = clampToRange(
            mode,
            "frontLength",
            fromDisplay(shared.len, unit),
          );
        }
        if (shared.shoulder !== undefined) {
          nextSet.shoulderWidth = clampToRange(
            mode,
            "shoulderWidth",
            fromDisplay(shared.shoulder, unit),
          );
        }
        if (shared.waist !== undefined) {
          nextSet.waistBelly = clampToRange(
            mode,
            "waistBelly",
            fromDisplay(shared.waist, unit),
          );
        }

        const bodyMeasurements =
          mode === "body" ? nextSet : state.bodyMeasurements;
        const shirtMeasurements =
          mode === "shirt" ? nextSet : state.shirtMeasurements;

        set({
          unit,
          mode,
          region: shared.region ?? state.region,
          fitPreference: shared.fit ?? state.fitPreference,
          fabricType: shared.fabric ?? state.fabricType,
          applyShrinkage:
            (shared.fabric ?? state.fabricType) === "heavy_cotton"
              ? (shared.shrink ?? state.applyShrinkage)
              : false,
          ...withActive(mode, bodyMeasurements, shirtMeasurements),
          isSaved: true,
          savedAt: Date.now(),
        });
      },
      markSaved: () => set({ isSaved: true, savedAt: Date.now() }),
      resetMeasurements: () =>
        set({
          ...withActive(get().mode, DEFAULT_BODY, DEFAULT_SHIRT),
          fitPreference: "regular",
          fabricType: "heavy_cotton",
          applyShrinkage: false,
          isSaved: false,
          savedAt: null,
        }),
    }),
    {
      name: STORAGE_KEY,
      skipHydration: true,
      partialize: (state) => ({
        unit: state.unit,
        mode: state.mode,
        region: state.region,
        chestOrPtp: state.chestOrPtp,
        frontLength: state.frontLength,
        shoulderWidth: state.shoulderWidth,
        waistBelly: state.waistBelly,
        fitPreference: state.fitPreference,
        fabricType: state.fabricType,
        applyShrinkage: state.applyShrinkage,
        bodyMeasurements: state.bodyMeasurements,
        shirtMeasurements: state.shirtMeasurements,
        isSaved: state.isSaved,
        savedAt: state.savedAt,
      }),
    },
  ),
);

export function selectActiveMeasurements(state: FitState): MeasurementSet {
  return activeSet(state);
}

export function selectDisplayMeasurement(
  state: FitState,
  key: MeasurementKey,
): number {
  return toDisplay(state[key], state.unit);
}

export type MetalType = 'gold' | 'silver';

export type WeightUnit =
  | 'tola'
  | 'gram'
  | 'aana'
  | 'lal'
  | 'point'
  | 'mg'
  | 'masa'
  | 'rati';

export const DEFAULT_GOLD_RATE = 246900;
export const DEFAULT_SILVER_RATE = 3140;

export const GOLD_REGIONAL_ADJUSTMENT = 500;
export const SILVER_REGIONAL_ADJUSTMENT = 15;

// Exact Nepali weight conversions relative to 1 Tola
export const GRAMS_PER_TOLA = 11.664;

export const WEIGHT_UNITS: {
  id: WeightUnit;
  label: string;
  shortEn: string;
  perTola: number;
}[] = [
  { id: 'tola', label: 'तोला', shortEn: 'Tola', perTola: 1 },
  { id: 'gram', label: 'ग्राम', shortEn: 'Gram', perTola: GRAMS_PER_TOLA },
  { id: 'aana', label: 'आना', shortEn: 'Aana', perTola: 16 },
  { id: 'lal', label: 'लाल', shortEn: 'Lal', perTola: 100 },
  { id: 'point', label: 'पोइन्ट', shortEn: 'Point', perTola: GRAMS_PER_TOLA * 100 },
  { id: 'mg', label: 'mg', shortEn: 'mg', perTola: GRAMS_PER_TOLA * 1000 },
  { id: 'masa', label: 'मासा', shortEn: 'Masa', perTola: 12 },
  { id: 'rati', label: 'रती', shortEn: 'Rati', perTola: 96 },
];

export interface CalculationResult {
  metal: MetalType;
  inputWeight: number;
  unit: WeightUnit;
  unitLabel: string;
  weightInTola: number;
  weightInGram: number;
  weightInAana: number;
  weightInLal: number;
  baseRatePerTola: number;
  regionalAdjustmentPerTola: number;
  effectiveRatePerTola: number;
  baseMetalValueWithoutAdj: number;
  regionalAdjustmentAmount: number;
  metalValue: number;
  jartiPercent: number;
  jartiWeightInTola: number;
  jartiWeightInGram: number;
  jartiAmount: number;
  jyalaAmount: number;
  grandTotal: number;
  calculatedAt: string;
}

export function getUnitMeta(unit: WeightUnit) {
  return WEIGHT_UNITS.find((u) => u.id === unit) ?? WEIGHT_UNITS[0];
}

export function convertToTola(weight: number, unit: WeightUnit): number {
  const meta = getUnitMeta(unit);
  return weight / meta.perTola;
}

export function calculateJewelryPrice(params: {
  metal: MetalType;
  baseRatePerTola: number;
  weight: number;
  unit: WeightUnit;
  jartiPercent: number;
  jyalaAmount: number;
}): CalculationResult {
  const { metal, baseRatePerTola, weight, unit, jartiPercent, jyalaAmount } = params;
  const meta = getUnitMeta(unit);
  const weightInTola = convertToTola(weight, unit);
  const weightInGram = weightInTola * GRAMS_PER_TOLA;
  const weightInAana = weightInTola * 16;
  const weightInLal = weightInTola * 100;

  const regionalAdjustmentPerTola =
    metal === 'gold' ? GOLD_REGIONAL_ADJUSTMENT : SILVER_REGIONAL_ADJUSTMENT;
  const effectiveRatePerTola = baseRatePerTola + regionalAdjustmentPerTola;

  const baseMetalValueWithoutAdj = weightInTola * baseRatePerTola;
  const regionalAdjustmentAmount = weightInTola * regionalAdjustmentPerTola;
  const metalValue = weightInTola * effectiveRatePerTola;

  const safeJartiPercent = metal === 'gold' ? Math.max(0, jartiPercent) : 0;
  const jartiWeightInTola = (weightInTola * safeJartiPercent) / 100;
  const jartiWeightInGram = jartiWeightInTola * GRAMS_PER_TOLA;
  const jartiAmount = (metalValue * safeJartiPercent) / 100;

  const safeJyala = Math.max(0, jyalaAmount);
  const grandTotal = metalValue + jartiAmount + safeJyala;

  return {
    metal,
    inputWeight: weight,
    unit,
    unitLabel: meta.label,
    weightInTola,
    weightInGram,
    weightInAana,
    weightInLal,
    baseRatePerTola,
    regionalAdjustmentPerTola,
    effectiveRatePerTola,
    baseMetalValueWithoutAdj,
    regionalAdjustmentAmount,
    metalValue,
    jartiPercent: safeJartiPercent,
    jartiWeightInTola,
    jartiWeightInGram,
    jartiAmount,
    jyalaAmount: safeJyala,
    grandTotal,
    calculatedAt: new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}

/** Format rupee amount using Indian/Nepali digit grouping (e.g. 2,47,400) */
export function formatNPR(amount: number, decimals = 0): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

/** Format decimal weight cleanly */
export function formatWeight(val: number, maxDecimals = 4): string {
  if (!Number.isFinite(val)) return '0';
  return val.toFixed(maxDecimals).replace(/\.?0+$/, '');
}

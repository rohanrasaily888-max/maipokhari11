import React from 'react';
import { Calculator } from 'lucide-react';
import {
  getUnitMeta,
  WEIGHT_UNITS,
  type MetalType,
  type WeightUnit,
} from '../utils/calculations';

interface CalculatorFormProps {
  metal: MetalType;
  weight: string;
  unit: WeightUnit;
  jarti: string;
  jyala: string;
  error: string;
  onWeightChange: (val: string) => void;
  onUnitChange: (unit: WeightUnit) => void;
  onJartiChange: (val: string) => void;
  onJyalaChange: (val: string) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export const CalculatorForm: React.FC<CalculatorFormProps> = ({
  metal,
  weight,
  unit,
  jarti,
  jyala,
  error,
  onWeightChange,
  onUnitChange,
  onJartiChange,
  onJyalaChange,
  onCalculate,
  onClear,
}) => {
  const isGold = metal === 'gold';
  const activeUnitMeta = getUnitMeta(unit);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-stone-200/90 p-5 sm:p-6 shadow-sm space-y-5"
    >
      {/* Weight Input */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor="weight-input"
            className="text-sm font-semibold text-stone-800"
          >
            {isGold ? 'सुनको तौल (Weight)' : 'चाँदीको तौल (Weight)'}
          </label>
          {weight && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-medium text-stone-500 hover:text-stone-800 transition cursor-pointer"
            >
              सफा गर्नुहोस्
            </button>
          )}
        </div>

        <div
          className={`flex items-center rounded-xl border bg-stone-50/70 transition-colors focus-within:bg-white ${
            error
              ? 'border-red-400 focus-within:border-red-500'
              : isGold
                ? 'border-stone-300 focus-within:border-[#d97706]'
                : 'border-stone-300 focus-within:border-[#1e293b]'
          }`}
        >
          <input
            id="weight-input"
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            placeholder="जस्तै: 10 वा 1.5"
            className="w-full px-4 py-3 text-lg sm:text-xl font-semibold font-mono tabular-nums text-stone-900 bg-transparent outline-none placeholder:font-sans placeholder:font-normal placeholder:text-stone-400"
          />
          <span
            className={`px-3.5 py-2 mr-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
              isGold
                ? 'bg-amber-100/80 text-amber-900'
                : 'bg-slate-200/80 text-slate-800'
            }`}
          >
            {activeUnitMeta.label}
          </span>
        </div>

        {error && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {error}
          </p>
        )}
      </div>

      {/* Weight Unit Pills */}
      <div>
        <span className="block text-xs font-medium text-stone-500 mb-2">
          तौलको एकाइ छान्नुहोस्
        </span>
        <div className="grid grid-cols-4 gap-2">
          {WEIGHT_UNITS.map((u) => {
            const active = u.id === unit;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onUnitChange(u.id)}
                className={`min-h-[42px] px-2 rounded-full text-xs sm:text-[13px] font-semibold border transition cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  active
                    ? isGold
                      ? 'bg-[#d97706] border-[#d97706] text-white shadow-sm focus-visible:outline-amber-600'
                      : 'bg-[#1e293b] border-[#1e293b] text-white shadow-sm focus-visible:outline-slate-700'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100 hover:border-stone-300 focus-visible:outline-stone-500'
                }`}
              >
                {u.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Jarti (Gold only) & Jyala */}
      <div className={`grid gap-3 ${isGold ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {isGold && (
          <div>
            <label
              htmlFor="jarti-input"
              className="block text-xs sm:text-sm font-semibold text-stone-800 mb-1.5"
            >
              जर्ती (Jarti %)
            </label>
            <div className="flex items-center rounded-xl border border-stone-300 bg-stone-50/70 focus-within:bg-white focus-within:border-[#d97706] transition-colors">
              <input
                id="jarti-input"
                type="number"
                inputMode="decimal"
                step="any"
                min="0"
                value={jarti}
                onChange={(e) => onJartiChange(e.target.value)}
                placeholder="0"
                className="w-full px-3.5 py-2.5 text-base font-semibold font-mono tabular-nums text-stone-900 bg-transparent outline-none"
              />
              <span className="pr-3 text-xs font-semibold text-stone-500 select-none">%</span>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="jyala-input"
            className="block text-xs sm:text-sm font-semibold text-stone-800 mb-1.5"
          >
            ज्याला (Jyala रु.)
          </label>
          <div
            className={`flex items-center rounded-xl border border-stone-300 bg-stone-50/70 focus-within:bg-white transition-colors ${
              isGold ? 'focus-within:border-[#d97706]' : 'focus-within:border-[#1e293b]'
            }`}
          >
            <span className="pl-3.5 text-xs font-semibold text-stone-500 select-none">रु.</span>
            <input
              id="jyala-input"
              type="number"
              inputMode="decimal"
              step="any"
              min="0"
              value={jyala}
              onChange={(e) => onJyalaChange(e.target.value)}
              placeholder="0"
              className="w-full px-2.5 py-2.5 text-base font-semibold font-mono tabular-nums text-stone-900 bg-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Primary Calculate Button */}
      <button
        type="submit"
        className={`w-full min-h-[50px] px-5 rounded-xl text-white text-[15px] sm:text-base font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isGold
            ? 'bg-[#d97706] hover:bg-[#b45309] focus-visible:outline-amber-600'
            : 'bg-[#1e293b] hover:bg-[#0f172a] focus-visible:outline-slate-800'
        }`}
      >
        <Calculator className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>हिसाब गर्नुहोस् (Enter)</span>
      </button>
    </form>
  );
};

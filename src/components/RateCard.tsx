import React, { useEffect, useRef, useState } from 'react';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import {
  DEFAULT_GOLD_RATE,
  DEFAULT_SILVER_RATE,
  formatNPR,
  GOLD_REGIONAL_ADJUSTMENT,
  SILVER_REGIONAL_ADJUSTMENT,
  type MetalType,
} from '../utils/calculations';

interface RateCardProps {
  metal: MetalType;
  baseRate: number;
  onRateChange: (nextRate: number) => void;
  onReset: () => void;
}

export const RateCard: React.FC<RateCardProps> = ({
  metal,
  baseRate,
  onRateChange,
  onReset,
}) => {
  const isGold = metal === 'gold';
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(String(baseRate));
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setDraft(String(baseRate));
  }, [baseRate, metal]);

  const adjustment = isGold ? GOLD_REGIONAL_ADJUSTMENT : SILVER_REGIONAL_ADJUSTMENT;
  const defaultRate = isGold ? DEFAULT_GOLD_RATE : DEFAULT_SILVER_RATE;
  const effectiveRate = baseRate + adjustment;
  const isModified = baseRate !== defaultRate;

  const commitValue = (raw: string) => {
    const cleaned = raw.replace(/[^0-9.]/g, '');
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed) && parsed > 0) {
      onRateChange(Math.round(parsed));
    } else {
      setDraft(String(baseRate));
    }
  };

  const handleEditFocus = () => {
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  return (
    <section
      className={`rounded-2xl p-5 sm:p-6 text-white shadow-sm transition-colors ${
        isGold ? 'rate-card-gold border border-[#d4a017]/35' : 'rate-card-silver border border-slate-600/40'
      }`}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2
            className={`text-sm sm:text-[15px] font-semibold tracking-wide ${
              isGold ? 'text-amber-200' : 'text-slate-200'
            }`}
          >
            {isGold ? 'छापावाल सुन (प्रतितोला भाउ)' : 'चाँदी (प्रतितोला भाउ)'}
          </h2>
          <p className={`mt-0.5 text-xs ${isGold ? 'text-amber-100/70' : 'text-slate-400'}`}>
            काठमाडौं आधार दर · FENEGOSIDA
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleEditFocus}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            title="भाउ सम्पादन गर्नुहोस्"
            aria-label="Edit rate"
          >
            {isEditing ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              onReset();
              setIsEditing(false);
            }}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
              isModified
                ? 'bg-white/18 hover:bg-white/28 text-white'
                : 'bg-white/10 hover:bg-white/20 text-white/85'
            }`}
            title={`डिफल्ट भाउ (रु. ${formatNPR(defaultRate)}) मा फर्काउनुहोस्`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>रिसेट</span>
          </button>
        </div>
      </div>

      {/* Editable Rate Input */}
      <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-black/25 border border-white/15 px-3.5 py-2.5 focus-within:border-white/45 transition-colors">
        <span
          className={`text-xl sm:text-2xl font-bold select-none shrink-0 ${
            isGold ? 'text-amber-300' : 'text-slate-300'
          }`}
        >
          रु.
        </span>
        <input
          ref={inputRef}
          type="number"
          inputMode="numeric"
          step="1"
          min="1"
          value={draft}
          onFocus={() => setIsEditing(true)}
          onChange={(e) => {
            setDraft(e.target.value);
            const parsed = Number(e.target.value);
            if (Number.isFinite(parsed) && parsed > 0) {
              onRateChange(Math.round(parsed));
            }
          }}
          onBlur={() => {
            setIsEditing(false);
            commitValue(draft);
          }}
          aria-label={isGold ? 'छापावाल सुन प्रतितोला भाउ' : 'चाँदी प्रतितोला भाउ'}
          className="w-full bg-transparent text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white outline-none placeholder:text-white/40"
        />
        <span className="text-xs text-white/70 whitespace-nowrap shrink-0">/ तोला</span>
      </div>

      {/* Regional Adjustment Preview */}
      <div
        className={`mt-3 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
          isGold ? 'border-amber-200/15 text-amber-100/90' : 'border-slate-500/25 text-slate-300'
        }`}
      >
        <span>
          स्थानीय समायोजन ({isGold ? '+ रु. ५००' : '+ रु. १५'}/तोला) सहित हिसाब हुने दर
        </span>
        <strong className="font-mono tabular-nums text-sm text-white">
          रु. {formatNPR(effectiveRate)} / तोला
        </strong>
      </div>

      {/* Required Save Note */}
      <p className={`mt-2.5 text-[11.5px] leading-relaxed ${isGold ? 'text-amber-100/70' : 'text-slate-400'}`}>
        तपाईंले राख्नुभएको भाउ मोबाइलमा आफैं सेभ (Save) भएर बस्छ।
      </p>
    </section>
  );
};

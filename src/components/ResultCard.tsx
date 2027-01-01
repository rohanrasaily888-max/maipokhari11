import React, { useState } from 'react';
import { Check, Copy, Scale } from 'lucide-react';
import {
  formatNPR,
  formatWeight,
  type CalculationResult,
  type MetalType,
} from '../utils/calculations';

interface ResultCardProps {
  metal: MetalType;
  result: CalculationResult | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ metal, result }) => {
  const isGold = metal === 'gold';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    const adjLabel = result.metal === 'gold' ? '+ रु. ५००/तोला' : '+ रु. १५/तोला';
    const lines = [
      `मैपोखरी ज्वेलर — ${result.metal === 'gold' ? 'सुन' : 'चाँदी'}को हिसाब`,
      `तौल: ${formatWeight(result.inputWeight)} ${result.unitLabel} (${formatWeight(result.weightInTola)} तोला / ${formatWeight(result.weightInGram, 3)} ग्राम)`,
      `आधार भाउ: रु. ${formatNPR(result.baseRatePerTola)} / तोला`,
      `स्थानीय समायोजन (${adjLabel}): रु. ${formatNPR(result.effectiveRatePerTola)} / तोला`,
      `धातु मूल्य: रु. ${formatNPR(result.metalValue, 2)}`,
    ];
    if (result.metal === 'gold') {
      lines.push(
        `जर्ती (${formatWeight(result.jartiPercent, 2)}%): रु. ${formatNPR(result.jartiAmount, 2)}`
      );
    }
    lines.push(`ज्याला: रु. ${formatNPR(result.jyalaAmount, 2)}`);
    lines.push(`जम्मा रकम: रु. ${formatNPR(result.grandTotal, 2)}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked silently
    }
  };

  if (!result || result.metal !== metal) {
    return (
      <section className="rounded-2xl bg-white border border-stone-200/90 border-dashed p-6 sm:p-7 text-center">
        <div
          className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
            isGold ? 'bg-amber-50 text-[#d97706]' : 'bg-slate-100 text-[#1e293b]'
          }`}
        >
          <Scale className="w-6 h-6" />
        </div>
        <h3 className="text-sm sm:text-[15px] font-semibold text-stone-800">
          हिसाबको विवरण यहाँ देखिनेछ
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13px] text-stone-500 max-w-xs mx-auto leading-relaxed">
          माथि तौल राखेर{' '}
          <strong className="text-stone-700">“हिसाब गर्नुहोस् (Enter)”</strong> थिच्नुहोस्।{' '}
          {isGold ? 'सुनमा + रु. ५००/तोला' : 'चाँदीमा + रु. १५/तोला'} स्थानीय समायोजन
          स्वतः जोडिनेछ।
        </p>
      </section>
    );
  }

  const adjText =
    result.metal === 'gold'
      ? 'स्थानीय समायोजन (+ रु. ५००/तोला)'
      : 'स्थानीय समायोजन (+ रु. १५/तोला)';

  return (
    <section
      key={`${result.metal}-${result.calculatedAt}-${result.grandTotal}`}
      className={`animate-result-in rounded-2xl bg-white border shadow-sm overflow-hidden ${
        isGold ? 'border-amber-200' : 'border-slate-300'
      }`}
    >
      {/* Top Grand Total Banner */}
      <div
        className={`px-5 py-4 sm:px-6 flex items-center justify-between gap-3 ${
          isGold ? 'bg-amber-50/90 border-b border-amber-200/80' : 'bg-slate-100/90 border-b border-slate-200'
        }`}
      >
        <div>
          <p className="text-xs font-semibold text-stone-600">
            जम्मा रकम ({result.metal === 'gold' ? 'सुन' : 'चाँदी'})
          </p>
          <p
            className={`mt-0.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight ${
              isGold ? 'text-[#b45309]' : 'text-[#0f172a]'
            }`}
          >
            रु. {formatNPR(result.grandTotal, 2)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold transition cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500"
          title="बिल विवरण कपी गर्नुहोस्"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'कपी भयो' : 'कपी'}</span>
        </button>
      </div>

      {/* Itemized Breakdown */}
      <div className="p-5 sm:p-6 space-y-3 text-sm">
        {/* Weight Equivalence Summary */}
        <div className="pb-3 border-b border-stone-100 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-stone-600 font-medium">तौल (Weight)</span>
          <div className="text-right">
            <span className="font-bold font-mono tabular-nums text-stone-900">
              {formatWeight(result.inputWeight)} {result.unitLabel}
            </span>
            <p className="text-[11.5px] font-mono tabular-nums text-stone-500 mt-0.5">
              {formatWeight(result.weightInTola, 4)} तोला · {formatWeight(result.weightInGram, 3)} ग्राम ·{' '}
              {formatWeight(result.weightInAana, 2)} आना · {formatWeight(result.weightInLal, 2)} लाल
            </p>
          </div>
        </div>

        {/* Base & Regional Rate */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-stone-600">आधार भाउ (FENEGOSIDA)</span>
          <span className="font-mono tabular-nums text-stone-800">
            रु. {formatNPR(result.baseRatePerTola)} / तोला
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className={isGold ? 'text-amber-800 font-medium' : 'text-slate-700 font-medium'}>
            {adjText}
          </span>
          <span
            className={`font-mono tabular-nums font-semibold ${
              isGold ? 'text-amber-800' : 'text-slate-800'
            }`}
          >
            + रु. {formatNPR(result.regionalAdjustmentAmount, 2)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
          <span>लागू भएको दर (समायोजन सहित)</span>
          <span className="font-mono tabular-nums font-semibold text-stone-700">
            रु. {formatNPR(result.effectiveRatePerTola)} / तोला
          </span>
        </div>

        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          <span className="text-stone-700 font-medium">
            {result.metal === 'gold' ? 'सुनको मूल्य' : 'चाँदीको मूल्य'} (समायोजन सहित)
          </span>
          <span className="font-mono tabular-nums font-semibold text-stone-900">
            रु. {formatNPR(result.metalValue, 2)}
          </span>
        </div>

        {/* Jarti (Gold only) */}
        {result.metal === 'gold' && (
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-stone-700">जर्ती (Jarti {formatWeight(result.jartiPercent, 2)}%)</span>
              {result.jartiPercent > 0 && (
                <p className="text-[11px] font-mono tabular-nums text-stone-500">
                  {formatWeight(result.jartiWeightInTola, 4)} तोला · {formatWeight(result.jartiWeightInGram, 3)} ग्राम
                </p>
              )}
            </div>
            <span className="font-mono tabular-nums font-medium text-stone-900">
              रु. {formatNPR(result.jartiAmount, 2)}
            </span>
          </div>
        )}

        {/* Jyala */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-stone-700">ज्याला (Jyala)</span>
          <span className="font-mono tabular-nums font-medium text-stone-900">
            रु. {formatNPR(result.jyalaAmount, 2)}
          </span>
        </div>

        {/* Final Grand Total Row */}
        <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
          <span className="text-base font-bold text-stone-900">जम्मा रकम</span>
          <span
            className={`text-lg font-bold font-mono tabular-nums ${
              isGold ? 'text-[#b45309]' : 'text-[#0f172a]'
            }`}
          >
            रु. {formatNPR(result.grandTotal, 2)}
          </span>
        </div>
      </div>
    </section>
  );
};

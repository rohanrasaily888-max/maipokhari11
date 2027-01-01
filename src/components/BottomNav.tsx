import React from 'react';
import { CircleDollarSign, Sparkles } from 'lucide-react';
import type { MetalType } from '../utils/calculations';

interface BottomNavProps {
  activeMetal: MetalType;
  onChange: (metal: MetalType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeMetal, onChange }) => {
  const isGold = activeMetal === 'gold';

  return (
    <nav
      aria-label="धातु छनोट"
      className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-2">
        <button
          type="button"
          onClick={() => onChange('gold')}
          className={`relative flex items-center justify-center gap-2 min-h-[54px] px-4 text-[15px] sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap border-t-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-500 ${
            isGold
              ? 'border-[#d97706] text-[#d97706] bg-amber-50/70'
              : 'border-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-50'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>सुन (Gold)</span>
        </button>

        <button
          type="button"
          onClick={() => onChange('silver')}
          className={`relative flex items-center justify-center gap-2 min-h-[54px] px-4 text-[15px] sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap border-t-[3px] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-slate-600 ${
            !isGold
              ? 'border-[#1e293b] text-[#1e293b] bg-slate-100/80'
              : 'border-transparent text-stone-500 hover:text-stone-800 hover:bg-stone-50'
          }`}
        >
          <CircleDollarSign className="w-4 h-4 shrink-0" />
          <span>चाँदी (Silver)</span>
        </button>
      </div>
    </nav>
  );
};

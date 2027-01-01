import React from 'react';
import { Smartphone, X } from 'lucide-react';

interface InstallGuideModalProps {
  open: boolean;
  isIOS: boolean;
  isInstalled: boolean;
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  open,
  isIOS,
  isInstalled,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white border border-stone-200 shadow-xl p-5 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1e1710] text-[#fbbf24] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <h3 id="install-guide-title" className="text-base font-bold text-stone-900">
              एप इन्स्टल गर्नुहोस्
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 cursor-pointer"
            aria-label="बन्द गर्नुहोस्"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isInstalled ? (
          <p className="text-sm text-stone-700 leading-relaxed">
            यो एप तपाईंको डिभाइसमा पहिले नै इन्स्टल भइसकेको छ।
          </p>
        ) : isIOS ? (
          <div className="space-y-2 text-sm text-stone-700 leading-relaxed">
            <p className="font-semibold text-stone-900">iPhone / iPad (Safari) मा:</p>
            <p>१. Safari को तल रहेको <strong>Share</strong> बटन थिच्नुहोस्।</p>
            <p>२. तल स्क्रोल गरेर <strong>Add to Home Screen</strong> छान्नुहोस्।</p>
          </div>
        ) : (
          <div className="space-y-2.5 text-sm text-stone-700 leading-relaxed">
            <p className="rounded-xl bg-amber-50 border border-amber-200/80 px-3.5 py-2.5 font-semibold text-amber-950">
              Chrome मेनु ⋮ → Install app / Add to Home screen
            </p>
            <p className="text-xs text-stone-600 leading-relaxed">
              सिधै एक-क्लिकमा इन्स्टल पपअप आउनको लागि यो एपलाई <strong>HTTPS</strong> (जस्तै:
              GitHub Pages, Netlify वा Vercel) मा होस्ट गर्नुहोस्। अफलाइन ब्याकअपको लागि माथिको{' '}
              <strong>.html</strong> बटन प्रयोग गर्न सक्नुहुन्छ।
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-xl bg-[#1e1710] hover:bg-[#332619] text-white text-sm font-semibold transition cursor-pointer"
        >
          ठीक छ
        </button>
      </div>
    </div>
  );
};

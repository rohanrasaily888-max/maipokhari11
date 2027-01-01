import React from 'react';
import { ArrowUpRight, Download, FileCode2, Gem } from 'lucide-react';
import type { MetalType } from '../utils/calculations';

interface HeaderProps {
  metal: MetalType;
  isInstalled: boolean;
  onInstallClick: () => void;
  onDownloadBackup: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metal,
  isInstalled,
  onInstallClick,
  onDownloadBackup,
}) => {
  const isGold = metal === 'gold';

  return (
    <header className="sticky top-0 z-30 bg-[#1e1710] border-b border-[#d4a017] text-white">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand Lockup */}
        <div className="flex items-center gap-2.5 min-w-0 shrink">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
              isGold
                ? 'border-[#d4a017] bg-[#2e2210] text-[#fbbf24]'
                : 'border-slate-300 bg-slate-800 text-slate-200'
            }`}
            aria-hidden="true"
          >
            <Gem className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </div>
          <div className="min-w-0 leading-tight">
            <h1 className="text-[15px] sm:text-lg font-bold tracking-tight text-white truncate whitespace-nowrap">
              मैपोखरी ज्वेलर
            </h1>
            <p className="text-[11px] sm:text-xs text-stone-300 truncate whitespace-nowrap">
              सुनचाँदी क्यालकुलेटर
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {!isInstalled && (
            <button
              type="button"
              onClick={onInstallClick}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-lg bg-[#d4a017] hover:bg-[#b88912] active:scale-[0.98] text-[#1e1710] text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              title="Install App (Chrome PWA)"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Install App</span>
            </button>
          )}

          <a
            href="https://www.fenegosida.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-9 px-2 sm:px-3 rounded-lg border border-[#d4a017]/50 bg-white/5 hover:bg-white/10 text-amber-200 text-[11px] sm:text-xs font-medium transition whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            title="FENEGOSIDA आधिकारिक वेबसाइट"
          >
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">(FENEGOSIDA)</span>
            <span className="sm:hidden">FENEGOSIDA</span>
          </a>

          <button
            type="button"
            onClick={onDownloadBackup}
            className="inline-flex items-center gap-1 h-9 px-2 sm:px-2.5 rounded-lg border border-stone-600/80 bg-white/5 hover:bg-white/10 text-stone-200 text-xs font-medium transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            title="Download single-file .html backup"
            aria-label="Download HTML Backup"
          >
            <FileCode2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline font-mono text-[11px]">.html</span>
          </button>
        </div>
      </div>
    </header>
  );
};

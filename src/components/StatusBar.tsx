import React, { useEffect, useState } from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import type { RateSource } from '../hooks/useRates';

interface StatusBarProps {
  lastUpdated: string;
  source: RateSource;
  isSyncing: boolean;
  isOnline: boolean;
  onRefresh: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  lastUpdated,
  source,
  isSyncing,
  isOnline,
  onRefresh,
}) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateText = now.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const timeText = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const updatedLabel = (() => {
    if (!isOnline) return 'अफलाइन मोड (सेभ गरिएको भाउ)';
    if (source === 'github') return 'GitHub लाइभ अपडेट';
    if (source === 'manual') return 'म्यानुअल सेभ गरिएको';
    return 'आधारभूत भाउ (FENEGOSIDA)';
  })();

  const formattedUpdatedTime = (() => {
    if (!lastUpdated) return '';
    try {
      const d = new Date(lastUpdated);
      if (Number.isNaN(d.getTime())) return '';
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  })();

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white border border-stone-200/90 text-xs text-stone-600">
      <div className="flex items-center gap-2 min-w-0 font-medium tabular-nums">
        <span className="text-stone-800 whitespace-nowrap">{dateText}</span>
        <span className="text-stone-300" aria-hidden="true">·</span>
        <span className="font-mono text-stone-700 whitespace-nowrap">{timeText}</span>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {!isOnline && <WifiOff className="w-3.5 h-3.5 text-amber-700 shrink-0" />}
        <span className="text-stone-600 whitespace-nowrap">
          {updatedLabel}
          {formattedUpdatedTime ? ` · ${formattedUpdatedTime}` : ''}
        </span>
        <button
          type="button"
          onClick={onRefresh}
          disabled={isSyncing}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-stone-700 hover:bg-stone-100 active:scale-[0.98] transition cursor-pointer disabled:opacity-50 whitespace-nowrap"
          title="GitHub/लाइभ भाउ रिफ्रेस गर्नुहोस्"
          aria-label="Refresh rates"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">अपडेट</span>
        </button>
      </div>
    </div>
  );
};

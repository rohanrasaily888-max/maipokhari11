import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_GOLD_RATE, DEFAULT_SILVER_RATE } from '../utils/calculations';

/**
 * Replace USERNAME/REPO with your GitHub repository to enable live auto-updates.
 * Expected JSON format:
 * {
 *   "gold": 246900,
 *   "silver": 3140,
 *   "updatedAt": "2026-12-31T08:00:00+05:45"
 * }
 */
export const GITHUB_RATES_URL =
  'https://raw.githubusercontent.com/USERNAME/REPO/main/rates.json';

const AUTO_REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes

const STORAGE_KEYS = {
  goldRate: 'maipokhari_gold_rate',
  silverRate: 'maipokhari_silver_rate',
  lastUpdated: 'maipokhari_rates_updated_at',
  rateSource: 'maipokhari_rates_source',
};

export type RateSource = 'default' | 'manual' | 'github' | 'offline';

interface RatesJsonPayload {
  gold?: number;
  silver?: number;
  updatedAt?: string;
}

function readStoredNumber(key: string, fallback: number): number {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function useRates() {
  const [goldRate, setGoldRateState] = useState<number>(() =>
    readStoredNumber(STORAGE_KEYS.goldRate, DEFAULT_GOLD_RATE)
  );
  const [silverRate, setSilverRateState] = useState<number>(() =>
    readStoredNumber(STORAGE_KEYS.silverRate, DEFAULT_SILVER_RATE)
  );
  const [lastUpdated, setLastUpdated] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.lastUpdated) || '';
    } catch {
      return '';
    }
  });
  const [source, setSource] = useState<RateSource>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.rateSource) as RateSource | null;
      return saved || 'default';
    } catch {
      return 'default';
    }
  });
  const [isSyncing, setIsSyncing] = useState(false);

  const persist = useCallback((gold: number, silver: number, src: RateSource, stamp?: string) => {
    const ts = stamp || new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEYS.goldRate, String(gold));
      localStorage.setItem(STORAGE_KEYS.silverRate, String(silver));
      localStorage.setItem(STORAGE_KEYS.lastUpdated, ts);
      localStorage.setItem(STORAGE_KEYS.rateSource, src);
    } catch {
      // Ignore storage quota errors
    }
    setLastUpdated(ts);
    setSource(src);
  }, []);

  const setGoldRate = useCallback(
    (value: number) => {
      const next = Math.max(0, Math.round(value));
      setGoldRateState(next);
      persist(next, silverRate, 'manual');
    },
    [persist, silverRate]
  );

  const setSilverRate = useCallback(
    (value: number) => {
      const next = Math.max(0, Math.round(value));
      setSilverRateState(next);
      persist(goldRate, next, 'manual');
    },
    [persist, goldRate]
  );

  const resetGoldRate = useCallback(() => {
    setGoldRateState(DEFAULT_GOLD_RATE);
    persist(DEFAULT_GOLD_RATE, silverRate, 'default');
  }, [persist, silverRate]);

  const resetSilverRate = useCallback(() => {
    setSilverRateState(DEFAULT_SILVER_RATE);
    persist(goldRate, DEFAULT_SILVER_RATE, 'default');
  }, [persist, goldRate]);

  /**
   * Fetch live rates from GitHub Raw JSON URL with local fallback.
   * When the URL is still the USERNAME/REPO placeholder, gracefully falls back
   * to the bundled ./rates.json or already saved/default localStorage rates.
   */
  const fetchRemoteRates = useCallback(
    async (isManualRefresh = false) => {
      const isPlaceholderUrl = GITHUB_RATES_URL.includes('/USERNAME/REPO/');

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        if (isManualRefresh) setSource('offline');
        return false;
      }

      // On automatic startup, don't overwrite a user's manually saved rate if URL is placeholder
      if (isPlaceholderUrl && !isManualRefresh) {
        return false;
      }

      setIsSyncing(true);
      try {
        const targetUrl = isPlaceholderUrl ? './rates.json' : GITHUB_RATES_URL;
        const response = await fetch(`${targetUrl}?t=${Date.now()}`, {
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = (await response.json()) as RatesJsonPayload;
        const nextGold =
          typeof data.gold === 'number' && data.gold > 0 ? Math.round(data.gold) : goldRate;
        const nextSilver =
          typeof data.silver === 'number' && data.silver > 0 ? Math.round(data.silver) : silverRate;

        setGoldRateState(nextGold);
        setSilverRateState(nextSilver);
        persist(
          nextGold,
          nextSilver,
          isPlaceholderUrl ? 'default' : 'github',
          data.updatedAt || new Date().toISOString()
        );
        return true;
      } catch {
        // Fallback smoothly to saved/default rates without clearing user data
        if (isManualRefresh && typeof navigator !== 'undefined' && !navigator.onLine) {
          setSource('offline');
        }
        return false;
      } finally {
        setIsSyncing(false);
      }
    },
    [goldRate, silverRate, persist]
  );

  // Periodic background rate sync (when GitHub URL is configured)
  useEffect(() => {
    void fetchRemoteRates(false);
    const interval = window.setInterval(() => {
      void fetchRemoteRates(false);
    }, AUTO_REFRESH_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [fetchRemoteRates]);

  return {
    goldRate,
    silverRate,
    lastUpdated,
    source,
    isSyncing,
    setGoldRate,
    setSilverRate,
    resetGoldRate,
    resetSilverRate,
    fetchRemoteRates,
  };
}

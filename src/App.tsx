import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CalculatorForm } from './components/CalculatorForm';
import { Header } from './components/Header';
import { InstallGuideModal } from './components/InstallGuideModal';
import { RateCard } from './components/RateCard';
import { ReferenceTable } from './components/ReferenceTable';
import { ResultCard } from './components/ResultCard';
import { StatusBar } from './components/StatusBar';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import { useRates } from './hooks/useRates';
import { downloadBackupHtml } from './utils/backupHtml';
import {
  calculateJewelryPrice,
  type CalculationResult,
  type MetalType,
  type WeightUnit,
} from './utils/calculations';

export default function App() {
  const [metal, setMetal] = useState<MetalType>('gold');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState<WeightUnit>('tola');
  const [jarti, setJarti] = useState('0');
  const [jyala, setJyala] = useState('0');
  const [error, setError] = useState('');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  const {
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
  } = useRates();

  const { canPrompt, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const isOnline = useOnlineStatus();

  const activeRate = metal === 'gold' ? goldRate : silverRate;

  // Update browser theme-color to complement active metal tab
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', '#1e1710');
    }
  }, [metal]);

  const handleCalculate = useCallback(() => {
    const parsedWeight = Number(weight);
    if (!weight.trim() || !Number.isFinite(parsedWeight) || parsedWeight <= 0) {
      setError('कृपया मान्य तौल (0 भन्दा बढी) राख्नुहोस्।');
      return;
    }

    if (!Number.isFinite(activeRate) || activeRate <= 0) {
      setError('कृपया मान्य प्रतितोला भाउ राख्नुहोस्।');
      return;
    }

    setError('');
    const parsedJarti = metal === 'gold' ? Number(jarti) || 0 : 0;
    const parsedJyala = Number(jyala) || 0;

    const computed = calculateJewelryPrice({
      metal,
      baseRatePerTola: activeRate,
      weight: parsedWeight,
      unit,
      jartiPercent: parsedJarti,
      jyalaAmount: parsedJyala,
    });
    setResult(computed);
  }, [weight, activeRate, metal, jarti, jyala, unit]);

  // Allow Enter key anywhere on page (except when focused on modal/buttons) to trigger calculation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || showInstallGuide) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
      if (target && target.tagName === 'INPUT' && target.closest('form')) return; // Form handles it
      if (weight.trim()) {
        e.preventDefault();
        handleCalculate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCalculate, showInstallGuide, weight]);

  const handleMetalChange = (next: MetalType) => {
    if (next === metal) return;
    setMetal(next);
    setError('');
  };

  const handleInstallClick = async () => {
    if (canPrompt) {
      const outcome = await promptInstall();
      if (outcome === 'unavailable') {
        setShowInstallGuide(true);
      }
    } else {
      setShowInstallGuide(true);
    }
  };

  const handleClear = () => {
    setWeight('');
    setJarti('0');
    setJyala('0');
    setError('');
    setResult(null);
  };

  const handleDownloadBackup = () => {
    downloadBackupHtml(goldRate, silverRate);
  };

  return (
    <div
      className={`min-h-dvh flex flex-col transition-colors duration-200 ${
        metal === 'gold' ? 'bg-[#f6f3ed]' : 'bg-[#f1f5f9]'
      }`}
    >
      <Header
        metal={metal}
        isInstalled={isInstalled}
        onInstallClick={() => void handleInstallClick()}
        onDownloadBackup={handleDownloadBackup}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3.5 sm:pt-5 pb-24 space-y-4">
        <StatusBar
          lastUpdated={lastUpdated}
          source={source}
          isSyncing={isSyncing}
          isOnline={isOnline}
          onRefresh={() => void fetchRemoteRates(true)}
        />

        {/* Responsive 2-column layout on desktop, clean vertical stack on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
          <div className="lg:col-span-6 space-y-4">
            <RateCard
              metal={metal}
              baseRate={activeRate}
              onRateChange={metal === 'gold' ? setGoldRate : setSilverRate}
              onReset={metal === 'gold' ? resetGoldRate : resetSilverRate}
            />

            <CalculatorForm
              metal={metal}
              weight={weight}
              unit={unit}
              jarti={jarti}
              jyala={jyala}
              error={error}
              onWeightChange={(val) => {
                setWeight(val);
                if (error) setError('');
              }}
              onUnitChange={setUnit}
              onJartiChange={setJarti}
              onJyalaChange={setJyala}
              onCalculate={handleCalculate}
              onClear={handleClear}
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <ResultCard metal={metal} result={result} />
            <ReferenceTable />
          </div>
        </div>
      </main>

      <BottomNav activeMetal={metal} onChange={handleMetalChange} />

      <InstallGuideModal
        open={showInstallGuide}
        isIOS={isIOS}
        isInstalled={isInstalled}
        onClose={() => setShowInstallGuide(false)}
      />
    </div>
  );
}

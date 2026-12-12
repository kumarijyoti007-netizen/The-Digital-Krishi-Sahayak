import { useEffect, useState } from 'react';
import { RotateCcw, Save, Trash2 } from 'lucide-react';
import { CROPS } from '../data/agriData';
import { TranslationDictionary } from '../data/translations';
import { Language, SavedCostEstimate } from '../types';

interface CostCalculatorProps {
  t: TranslationDictionary;
  lang: Language;
  initialCropId?: string;
  initialAcres?: number;
}

type LandUnit = 'acre' | 'bigha' | 'kattha';

const STORAGE_KEY = 'smart_krishi_saved_estimates_v1';

// Bihar standard conversion: 1 Acre ≈ 1.60 Bigha; 1 Bigha = 20 Kattha (1 Acre ≈ 32 Kattha)
function toAcres(value: number, unit: LandUnit): number {
  if (unit === 'bigha') return value / 1.6;
  if (unit === 'kattha') return value / 32;
  return value;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function CostCalculator({ t, lang, initialCropId, initialAcres }: CostCalculatorProps) {
  const [cropId, setCropId] = useState<string>(initialCropId || 'wheat');
  const [areaValue, setAreaValue] = useState<number>(initialAcres || 1);
  const [areaUnit, setAreaUnit] = useState<LandUnit>('bigha');

  const [landPrep, setLandPrep] = useState<number>(1625);
  const [seeds, setSeeds] = useState<number>(1310);
  const [fertilizer, setFertilizer] = useState<number>(2000);
  const [irrigation, setIrrigation] = useState<number>(1750);
  const [protection, setProtection] = useState<number>(625);
  const [labor, setLabor] = useState<number>(2625);
  const [expectedYield, setExpectedYield] = useState<number>(12);
  const [marketRate, setMarketRate] = useState<number>(2425);

  const [saved, setSaved] = useState<SavedCostEstimate[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedCostEstimate[]) : [];
    } catch {
      return [];
    }
  });

  const applyPreset = (targetCropId: string, value: number, unit: LandUnit) => {
    const crop = CROPS.find((c) => c.id === targetCropId) ?? CROPS[0];
    const factor = toAcres(Math.max(0.1, value), unit);
    setLandPrep(Math.round(crop.defaultCostsPerAcre.landPrep * factor));
    setSeeds(Math.round(crop.defaultCostsPerAcre.seeds * factor));
    setFertilizer(Math.round(crop.defaultCostsPerAcre.fertilizer * factor));
    setIrrigation(Math.round(crop.defaultCostsPerAcre.irrigation * factor));
    setProtection(Math.round(crop.defaultCostsPerAcre.protection * factor));
    setLabor(Math.round(crop.defaultCostsPerAcre.labor * factor));
    const avgYield = (crop.expectedYieldQuintalPerAcre[0] + crop.expectedYieldQuintalPerAcre[1]) / 2;
    setExpectedYield(Number((avgYield * factor).toFixed(1)));
    setMarketRate(crop.indicativePricePerQuintal);
  };

  useEffect(() => {
    if (initialCropId) {
      setCropId(initialCropId);
      const val = initialAcres || 1;
      setAreaUnit('acre');
      setAreaValue(val);
      applyPreset(initialCropId, val, 'acre');
    } else {
      applyPreset(cropId, areaValue, areaUnit);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCropId, initialAcres]);

  const handleCropChange = (nextCropId: string) => {
    setCropId(nextCropId);
    applyPreset(nextCropId, areaValue, areaUnit);
  };

  const handleUnitChange = (nextUnit: LandUnit) => {
    setAreaUnit(nextUnit);
    applyPreset(cropId, areaValue, nextUnit);
  };

  const handleAreaChange = (nextArea: number) => {
    const clean = Math.max(0.1, nextArea);
    setAreaValue(clean);
    applyPreset(cropId, clean, areaUnit);
  };

  const handleClearZero = () => {
    setLandPrep(0);
    setSeeds(0);
    setFertilizer(0);
    setIrrigation(0);
    setProtection(0);
    setLabor(0);
  };

  const totalCost = landPrep + seeds + fertilizer + irrigation + protection + labor;
  const costPerUnit = areaValue > 0 ? totalCost / areaValue : totalCost;
  const estimatedRevenue = expectedYield * marketRate;
  const netMargin = estimatedRevenue - totalCost;

  const selectedCrop = CROPS.find((c) => c.id === cropId) ?? CROPS[0];

  const handleSave = () => {
    const entry: SavedCostEstimate = {
      id: `${Date.now()}`,
      createdAt: new Date().toLocaleDateString(),
      cropId,
      cropLabel: selectedCrop.name[lang],
      areaValue,
      areaUnit,
      totalCost,
      estimatedRevenue,
      netMargin,
    };
    const updated = [entry, ...saved].slice(0, 8);
    setSaved(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const handleDelete = (id: string) => {
    const updated = saved.filter((item) => item.id !== id);
    setSaved(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const unitLabels: Record<LandUnit, string> = {
    acre: t.unitAcre,
    bigha: t.unitBigha,
    kattha: t.unitKattha,
  };

  const costFields = [
    { id: 'cost-prep', label: t.costLandPrep, value: landPrep, setter: setLandPrep },
    { id: 'cost-seeds', label: t.costSeeds, value: seeds, setter: setSeeds },
    { id: 'cost-fert', label: t.costFertilizer, value: fertilizer, setter: setFertilizer },
    { id: 'cost-irr', label: t.costIrrigation, value: irrigation, setter: setIrrigation },
    { id: 'cost-prot', label: t.costProtection, value: protection, setter: setProtection },
    { id: 'cost-labor', label: t.costLabor, value: labor, setter: setLabor },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219] [text-wrap:balance]">
          {t.calcTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#4A584E] max-w-2xl">{t.calcSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <div className="lg:col-span-7 bg-white border border-[#E2E7DF] rounded-2xl p-6 space-y-6">
          {/* Crop, Area, Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-[#E2E7DF]">
            <div className="space-y-1.5">
              <label htmlFor="calc-crop" className="block text-xs font-semibold text-[#132219]">
                {t.calcCropSelect}
              </label>
              <select
                id="calc-crop"
                value={cropId}
                onChange={(e) => handleCropChange(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-[#F7F8F5] px-3 py-2 text-sm font-medium text-[#132219]"
              >
                {CROPS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-area" className="block text-xs font-semibold text-[#132219]">
                {t.calcAreaInput}
              </label>
              <input
                id="calc-area"
                type="number"
                min={0.5}
                step={0.5}
                value={areaValue}
                onChange={(e) => handleAreaChange(Number(e.target.value) || 1)}
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-[#F7F8F5] px-3 py-2 text-sm font-mono tabular-nums text-[#132219]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-unit" className="block text-xs font-semibold text-[#132219]">
                {t.calcUnitLabel}
              </label>
              <select
                id="calc-unit"
                value={areaUnit}
                onChange={(e) => handleUnitChange(e.target.value as LandUnit)}
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-[#F7F8F5] px-3 py-2 text-sm font-medium text-[#132219]"
              >
                <option value="bigha">{t.unitBigha}</option>
                <option value="kattha">{t.unitKattha}</option>
                <option value="acre">{t.unitAcre}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#5B6B60]">{t.unitConversionHint}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyPreset(cropId, areaValue, areaUnit)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#CBD5C8] bg-[#F7F8F5] hover:bg-[#ECEFE9] text-xs font-semibold text-[#132219] cursor-pointer"
              >
                {t.calcLoadPreset}
              </button>
              <button
                type="button"
                onClick={handleClearZero}
                className="min-h-[40px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E7DF] text-xs font-medium text-[#4A584E] hover:bg-[#F7F8F5] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.calcReset}</span>
              </button>
            </div>
          </div>

          {/* 6 Expense Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {costFields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label htmlFor={field.id} className="block text-xs font-medium text-[#37453C]">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  min={0}
                  step={50}
                  value={field.value}
                  onChange={(e) => field.setter(Math.max(0, Number(e.target.value) || 0))}
                  className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-white px-3.5 py-2 text-sm font-mono tabular-nums text-[#132219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                />
              </div>
            ))}
          </div>

          {/* Expected Yield & Rate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E7DF]">
            <div className="space-y-1.5">
              <label htmlFor="calc-yield" className="block text-xs font-medium text-[#37453C]">
                {t.expectedYieldInput}
              </label>
              <input
                id="calc-yield"
                type="number"
                min={0}
                step={0.5}
                value={expectedYield}
                onChange={(e) => setExpectedYield(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-white px-3.5 py-2 text-sm font-mono tabular-nums text-[#132219]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="calc-rate" className="block text-xs font-medium text-[#37453C]">
                {t.marketRateInput}
              </label>
              <input
                id="calc-rate"
                type="number"
                min={0}
                step={50}
                value={marketRate}
                onChange={(e) => setMarketRate(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-white px-3.5 py-2 text-sm font-mono tabular-nums text-[#132219]"
              />
            </div>
          </div>
        </div>

        {/* Right: Summary & Saved Calculations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-[#133A24] to-[#1D5436] text-white border border-[#194A2D] rounded-2xl p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#FDE68A]">
                {selectedCrop.name[lang]} · {areaValue} {unitLabels[areaUnit]}
              </p>
              <h2 className="text-lg font-semibold text-white mt-0.5">
                {t.summaryTotalCost}
              </h2>
            </div>

            <div className="space-y-3 border-y border-white/15 py-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#D1E7D8]">{t.summaryTotalCost}</span>
                <span className="text-2xl font-bold font-mono tabular-nums text-white">
                  {formatInr(totalCost)}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-[#D1E7D8]">{t.summaryCostPerUnit}</span>
                <span className="font-semibold font-mono tabular-nums text-white">
                  {formatInr(costPerUnit)}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-[#D1E7D8]">{t.summaryEstRevenue}</span>
                <span className="font-semibold font-mono tabular-nums text-white">
                  {formatInr(estimatedRevenue)}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-2 border-t border-white/15">
                <span className="text-sm font-semibold text-white">{t.summaryEstMargin}</span>
                <span
                  className={`text-xl font-bold font-mono tabular-nums ${
                    netMargin >= 0 ? 'text-[#FCD34D]' : 'text-[#FCA5A5]'
                  }`}
                >
                  {formatInr(netMargin)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#132219] px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{t.saveEstimateBtn}</span>
            </button>
          </div>

          {/* Saved Estimates */}
          <div className="bg-white border border-[#E2E7DF] rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-[#132219]">{t.savedEstimatesTitle}</h3>
            {saved.length === 0 ? (
              <p className="text-sm text-[#5B6B60]">{t.noSavedEstimates}</p>
            ) : (
              <div className="divide-y divide-[#E2E7DF]">
                {saved.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#132219]">
                        {item.cropLabel} · {item.areaValue} {unitLabels[item.areaUnit]}
                      </p>
                      <p className="text-xs font-mono tabular-nums text-[#4A584E] mt-0.5">
                        {formatInr(item.totalCost)} → {formatInr(item.netMargin)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={t.deleteEstimate}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#5B6B60] hover:text-[#B91C1C] hover:bg-[#FEF6F6] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

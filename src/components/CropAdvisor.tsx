import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { CROPS } from '../data/agriData';
import { TranslationDictionary } from '../data/translations';
import { CropInfo, District, IrrigationAccess, Language, Season, SoilType } from '../types';

interface CropAdvisorProps {
  t: TranslationDictionary;
  lang: Language;
  selectedDistrict: District;
  onEstimateCost: (cropId: string, acres: number) => void;
}

export function CropAdvisor({ t, lang, selectedDistrict, onEstimateCost }: CropAdvisorProps) {
  const [season, setSeason] = useState<Season>('kharif');
  const [soil, setSoil] = useState<SoilType>(selectedDistrict.primarySoils[0] ?? 'alluvial');
  const [irrigation, setIrrigation] = useState<IrrigationAccess>('assured');
  const [acres, setAcres] = useState<number>(1);

  const recommended = useMemo(() => {
    const scored: Array<{ crop: CropInfo; strength: 'best' | 'moderate' }> = [];

    for (const crop of CROPS) {
      if (!crop.seasons.includes(season)) continue;
      const soilMatch = crop.soils.includes(soil);
      const irrigationMatch = crop.irrigation.includes(irrigation);

      if (soilMatch && irrigationMatch) {
        const isPrimarySoil = crop.soils[0] === soil;
        const isPrimaryIrrigation = crop.irrigation[0] === irrigation;
        scored.push({
          crop,
          strength: isPrimarySoil || isPrimaryIrrigation ? 'best' : 'moderate',
        });
      } else if (soilMatch && irrigation === 'assured') {
        scored.push({ crop, strength: 'moderate' });
      }
    }

    return scored.sort((a, b) => (a.strength === b.strength ? 0 : a.strength === 'best' ? -1 : 1));
  }, [season, soil, irrigation]);

  const safeAcres = Number.isFinite(acres) && acres > 0 ? acres : 1;

  const seasons: Array<{ id: Season; label: string }> = [
    { id: 'kharif', label: t.seasonKharif },
    { id: 'rabi', label: t.seasonRabi },
    { id: 'zaid', label: t.seasonZaid },
  ];

  const soils: Array<{ id: SoilType; label: string }> = [
    { id: 'alluvial', label: t.soilAlluvial },
    { id: 'clay', label: t.soilClay },
    { id: 'sandy_loam', label: t.soilSandyLoam },
    { id: 'black_regur', label: t.soilBlackRegur },
  ];

  const irrigations: Array<{ id: IrrigationAccess; label: string }> = [
    { id: 'assured', label: t.irrAssured },
    { id: 'limited', label: t.irrLimited },
    { id: 'rainfed', label: t.irrRainfed },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#15803D]">
          {selectedDistrict.name[lang]} · {selectedDistrict.agroZone[lang]}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219] [text-wrap:balance]">
          {t.cropsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#4A584E] max-w-2xl">{t.cropsSubtitle}</p>
      </div>

      {/* Rule Inputs Panel */}
      <div className="bg-white border border-[#E2E7DF] rounded-2xl p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Season */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#15803D]">{t.selectSeason}</span>
            <div className="flex flex-col gap-1.5">
              {seasons.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeason(item.id)}
                  className={`min-h-[44px] text-left px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    season === item.id
                      ? 'bg-[#15803D] text-white border-[#15803D]'
                      : 'bg-[#F4F8F2] text-[#37453C] border-[#DCE6D8] hover:border-[#15803D]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Soil Type */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#B45309]">{t.selectSoil}</span>
            <div className="flex flex-col gap-1.5">
              {soils.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSoil(item.id)}
                  className={`min-h-[44px] text-left px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    soil === item.id
                      ? 'bg-[#B45309] text-white border-[#B45309]'
                      : 'bg-[#FFFBEB] text-[#37453C] border-[#F3E2B3] hover:border-[#B45309]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Irrigation */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#0369A1]">{t.selectIrrigation}</span>
            <div className="flex flex-col gap-1.5">
              {irrigations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIrrigation(item.id)}
                  className={`min-h-[44px] text-left px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                    irrigation === item.id
                      ? 'bg-[#0369A1] text-white border-[#0369A1]'
                      : 'bg-[#F0F9FF] text-[#37453C] border-[#CBE2F5] hover:border-[#0369A1]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Land Area */}
          <div className="space-y-2">
            <label htmlFor="advisor-acres" className="block text-xs font-semibold text-[#132219]">
              {t.landAreaLabel}
            </label>
            <input
              id="advisor-acres"
              type="number"
              min={0.25}
              max={100}
              step={0.25}
              value={acres}
              onChange={(e) => setAcres(Math.max(0.1, Number(e.target.value) || 0.5))}
              className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-[#F7F8F5] px-3.5 py-2 text-base font-mono tabular-nums text-[#132219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
            />
            <p className="text-xs text-[#5B6B60] tabular-nums">
              {safeAcres} {t.unitAcre} ≈ {(safeAcres * 1.6).toFixed(2)} {t.unitBigha}
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-[#132219]">
            {t.recommendedCropsHeading} ({recommended.length})
          </h2>
        </div>

        {recommended.length === 0 ? (
          <div className="bg-white border border-[#E2E7DF] rounded-2xl p-8 text-center">
            <p className="text-sm text-[#4A584E]">{t.noCropMatches}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommended.map(({ crop, strength }) => {
              const seedTotal = (crop.seedRateKgPerAcre * safeAcres).toFixed(1);
              const yieldMin = (crop.expectedYieldQuintalPerAcre[0] * safeAcres).toFixed(1);
              const yieldMax = (crop.expectedYieldQuintalPerAcre[1] * safeAcres).toFixed(1);

              return (
                <article
                  key={crop.id}
                  className="bg-white border border-[#E2E7DF] rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Header Metadata */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#5B6B60]">
                          {crop.category[lang]} ·{' '}
                          <span
                            className={
                              strength === 'best' ? 'font-semibold text-[#15803D]' : 'font-semibold text-[#B45309]'
                            }
                          >
                            {strength === 'best' ? t.matchBest : t.matchModerate}
                          </span>
                        </p>
                        <h3 className="text-xl font-bold text-[#132219] mt-0.5">{crop.name[lang]}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onEstimateCost(crop.id, safeAcres)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Calculator className="w-4 h-4" aria-hidden="true" />
                        <span>{t.estimateCostForCrop}</span>
                      </button>
                    </div>

                    {/* Key Agronomic Grid */}
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 py-3 border-y border-[#E2E7DF] text-sm">
                      <div>
                        <dt className="text-xs text-[#5B6B60]">{t.sowingWindowLabel}</dt>
                        <dd className="font-medium text-[#132219] mt-0.5">{crop.sowingWindow[lang]}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5B6B60]">{t.durationLabel}</dt>
                        <dd className="font-medium font-mono tabular-nums text-[#132219] mt-0.5">
                          {crop.durationDays} days
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5B6B60]">{t.seedNeededLabel}</dt>
                        <dd className="font-medium font-mono tabular-nums text-[#132219] mt-0.5">
                          {seedTotal} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#5B6B60]">{t.expectedYieldLabel}</dt>
                        <dd className="font-medium font-mono tabular-nums text-[#132219] mt-0.5">
                          {yieldMin}–{yieldMax} qtl
                        </dd>
                      </div>
                    </dl>

                    <div className="space-y-1.5 text-sm">
                      <p className="text-xs font-semibold text-[#132219]">{t.waterNeedLabel}</p>
                      <p className="text-[#4A584E] leading-relaxed">{crop.waterRequirement[lang]}</p>
                    </div>

                    <p
                      className={`text-sm rounded-xl p-3.5 leading-relaxed border ${
                        strength === 'best'
                          ? 'text-[#14532D] bg-[#F0FDF4] border-[#BBF7D0]'
                          : 'text-[#78350F] bg-[#FFFBEB] border-[#FDE68A]'
                      }`}
                    >
                      {crop.advisory[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

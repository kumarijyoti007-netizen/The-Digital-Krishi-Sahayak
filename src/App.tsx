import { useCallback, useEffect, useState } from 'react';
import { Calculator, Home, Landmark, Sprout, Stethoscope } from 'lucide-react';
import { DISTRICTS } from './data/agriData';
import { TRANSLATIONS } from './data/translations';
import { Language, TabId, WeatherResponse } from './types';
import { OverviewSection } from './components/OverviewSection';
import { CropAdvisor } from './components/CropAdvisor';
import { CostCalculator } from './components/CostCalculator';
import { CropHealthHub } from './components/CropHealthHub';
import { SchemesDirectory } from './components/SchemesDirectory';

const LANG_KEY = 'smart_krishi_lang';
const DISTRICT_KEY = 'smart_krishi_district';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'hi' || saved === 'bn') return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  const [districtId, setDistrictId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(DISTRICT_KEY);
      if (saved && DISTRICTS.some((d) => d.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'munger';
  });

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [calcSeedCrop, setCalcSeedCrop] = useState<{ cropId: string; acres: number } | null>(null);

  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];
  const selectedDistrict = DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[0];

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    try {
      localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // ignore
    }
  };

  const handleDistrictChange = (nextId: string) => {
    setDistrictId(nextId);
    try {
      localStorage.setItem(DISTRICT_KEY, nextId);
    } catch {
      // ignore
    }
  };

  const loadWeather = useCallback(async () => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const res = await fetch(
        `/api/weather?lat=${selectedDistrict.lat}&lon=${selectedDistrict.lon}`
      );
      if (!res.ok) {
        throw new Error('Weather error');
      }
      const data = (await res.json()) as WeatherResponse;
      setWeather(data);
    } catch {
      setWeatherError('Failed');
    } finally {
      setWeatherLoading(false);
    }
  }, [selectedDistrict.lat, selectedDistrict.lon]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  const handleEstimateCostFromCrop = (cropId: string, acres: number) => {
    setCalcSeedCrop({ cropId, acres });
    setActiveTab('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: TabId; label: string; icon: typeof Home }> = [
    { id: 'overview', label: t.navOverview, icon: Home },
    { id: 'crops', label: t.navCrops, icon: Sprout },
    { id: 'calculator', label: t.navCalculator, icon: Calculator },
    { id: 'health', label: t.navHealth, icon: Stethoscope },
    { id: 'schemes', label: t.navSchemes, icon: Landmark },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F2] text-[#132219] border-t-4 border-t-[#15803D]">
      {/* Top Bar: 3-zone contract on desktop, non-sticky compact header on mobile */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-[#D7E3D2] md:sticky md:top-0 md:z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabChange('overview')}
            className="text-lg font-bold tracking-tight text-[#14532D] hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
          >
            {t.brandName}
          </button>

          {/* Zone 2: 5 concise single-line nav links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabChange(item.id)}
                  className={`min-h-[40px] px-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] ${
                    active
                      ? 'border-[#15803D] text-[#14532D] font-semibold'
                      : 'border-transparent text-[#4A584E] hover:text-[#15803D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Language Segmented Control */}
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center gap-0.5 p-1 bg-[#EBF1E7] border border-[#D7E3D2] rounded-xl shrink-0"
          >
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'bn', label: 'বাংলা' },
              ] as Array<{ id: Language; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleLanguageChange(opt.id)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.id
                    ? 'bg-[#15803D] text-white shadow-xs'
                    : 'text-[#37453C] hover:text-[#14532D]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-24 md:pb-12">
        {activeTab === 'overview' && (
          <OverviewSection
            t={t}
            lang={lang}
            districts={DISTRICTS}
            selectedDistrict={selectedDistrict}
            onSelectDistrict={handleDistrictChange}
            weather={weather}
            weatherLoading={weatherLoading}
            weatherError={weatherError}
            onRefreshWeather={loadWeather}
            onNavigate={handleTabChange}
          />
        )}

        {activeTab === 'crops' && (
          <CropAdvisor
            t={t}
            lang={lang}
            selectedDistrict={selectedDistrict}
            onEstimateCost={handleEstimateCostFromCrop}
          />
        )}

        {activeTab === 'calculator' && (
          <CostCalculator
            t={t}
            lang={lang}
            initialCropId={calcSeedCrop?.cropId}
            initialAcres={calcSeedCrop?.acres}
          />
        )}

        {activeTab === 'health' && (
          <CropHealthHub
            t={t}
            lang={lang}
            selectedDistrict={selectedDistrict}
          />
        )}

        {activeTab === 'schemes' && <SchemesDirectory t={t} lang={lang} />}
      </main>

      {/* Clean Footer */}
      <footer className="bg-[#EEF3EA] border-t border-[#D7E3D2] pb-20 md:pb-8 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4A584E]">
          <p className="max-w-2xl leading-relaxed">{t.footerNote}</p>
          <p className="whitespace-nowrap shrink-0 font-medium text-[#14532D]">{t.footerTeam}</p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Thumb Navigation (< 10% viewport height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D7E3D2]"
      >
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-1 px-1 transition-colors cursor-pointer ${
                  active ? 'bg-[#ECFDF5] text-[#15803D] font-semibold' : 'text-[#4A584E]'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] leading-none truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

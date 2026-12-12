import { CloudRain, Droplets, MapPin, RefreshCw, Sun, Wind, ArrowRight, Sprout, Calculator, Stethoscope, Landmark } from 'lucide-react';
import { District, Language, TabId, WeatherResponse } from '../types';
import { TranslationDictionary } from '../data/translations';
import { describeWeatherCode, formatShortDay } from '../utils/weatherHelpers';

interface OverviewSectionProps {
  t: TranslationDictionary;
  lang: Language;
  districts: District[];
  selectedDistrict: District;
  onSelectDistrict: (districtId: string) => void;
  weather: WeatherResponse | null;
  weatherLoading: boolean;
  weatherError: string | null;
  onRefreshWeather: () => void;
  onNavigate: (tab: TabId) => void;
}

export function OverviewSection({
  t,
  lang,
  districts,
  selectedDistrict,
  onSelectDistrict,
  weather,
  weatherLoading,
  weatherError,
  onRefreshWeather,
  onNavigate,
}: OverviewSectionProps) {
  const todayRainProb = weather?.daily.precipitation_probability_max?.[0] ?? 0;
  const currentWind = weather?.current.wind_speed_10m ?? 0;

  let sprayAdvisory = t.advisorySprayOk;
  let sprayStatus: 'ok' | 'warn' = 'ok';
  if (todayRainProb >= 55) {
    sprayAdvisory = t.advisorySprayRain;
    sprayStatus = 'warn';
  } else if (currentWind >= 18) {
    sprayAdvisory = t.advisorySprayWindy;
    sprayStatus = 'warn';
  }

  const irrigationAdvisory =
    todayRainProb >= 55 ? t.advisoryIrrigateSkip : t.advisoryIrrigateNormal;

  return (
    <div className="space-y-10">
      {/* Hero + Live Weather Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Rich Forest-Green Hero & District Control */}
        <div className="lg:col-span-7 bg-gradient-to-br from-[#133A24] via-[#1B4D30] to-[#24633E] text-white border border-[#194A2D] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#FDE68A] tracking-wide">
              {t.heroEyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="text-base text-[#E2EFE6] leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>
          </div>

          <div className="space-y-5">
            {/* District Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-white/15">
              <label
                htmlFor="district-select"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FDE68A] whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />
                <span>{t.districtLabel}</span>
              </label>
              <select
                id="district-select"
                value={selectedDistrict.id}
                onChange={(e) => onSelectDistrict(e.target.value)}
                className="min-h-[44px] w-full sm:w-auto sm:min-w-[260px] rounded-xl border border-white/25 bg-white text-sm font-semibold text-[#132219] px-3.5 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
              >
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name[lang]}, {d.state[lang]}
                  </option>
                ))}
              </select>
              <span className="text-xs text-[#C6DFCD]">
                {selectedDistrict.agroZone[lang]}
              </span>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('crops')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#132219] px-5 py-2.5 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FBBF24]"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('calculator')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
              >
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Sky-Tinted Live Local Weather Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#F0F9FF] via-white to-white border border-[#C7DFEE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#132219]">
                {t.weatherHeading}
              </h2>
              <p className="text-xs font-medium text-[#0369A1]">
                {selectedDistrict.name[lang]} · {selectedDistrict.state[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={onRefreshWeather}
              disabled={weatherLoading}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-white px-3 py-1.5 text-xs font-semibold text-[#0369A1] hover:bg-[#E0F2FE] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${weatherLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{t.weatherRefresh}</span>
            </button>
          </div>

          {weatherLoading && !weather ? (
            <div className="space-y-3 py-6" aria-busy="true">
              <div className="h-12 w-36 bg-[#E0F2FE] rounded-lg animate-pulse" />
              <div className="h-4 w-48 bg-[#E0F2FE] rounded animate-pulse" />
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="h-14 bg-[#E0F2FE] rounded-lg animate-pulse" />
                <div className="h-14 bg-[#E0F2FE] rounded-lg animate-pulse" />
                <div className="h-14 bg-[#E0F2FE] rounded-lg animate-pulse" />
              </div>
              <p className="text-xs text-[#5B6B60]">{t.weatherLoading}</p>
            </div>
          ) : weatherError ? (
            <div className="rounded-xl border border-[#F3D4D4] bg-[#FEF6F6] p-5 space-y-3">
              <p className="text-sm font-medium text-[#991B1B]">{t.weatherError}</p>
              <button
                type="button"
                onClick={onRefreshWeather}
                className="min-h-[40px] rounded-lg bg-[#991B1B] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                {t.weatherRetry}
              </button>
            </div>
          ) : weather ? (
            <>
              <div className="flex items-end justify-between gap-4 border-b border-[#DCEAF4] pb-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold font-mono tabular-nums text-[#0F172A]">
                      {Math.round(weather.current.temperature_2m)}°C
                    </span>
                    <span className="text-sm font-semibold text-[#0369A1]">
                      {describeWeatherCode(weather.current.weather_code, lang)}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] mt-1 tabular-nums">
                    {t.tempFeelsLike}: {Math.round(weather.current.apparent_temperature)}°C
                  </p>
                </div>
                <div
                  className={`p-3 rounded-xl ${
                    todayRainProb >= 50
                      ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                      : 'bg-[#FEF3C7] text-[#D97706]'
                  }`}
                >
                  {todayRainProb >= 50 ? (
                    <CloudRain className="w-7 h-7" aria-hidden="true" />
                  ) : (
                    <Sun className="w-7 h-7" aria-hidden="true" />
                  )}
                </div>
              </div>

              {/* 3 Metrics Row with Color Coding */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] p-2.5">
                  <div className="flex items-center justify-center gap-1 text-xs font-medium text-[#1D4ED8]">
                    <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.humidity}</span>
                  </div>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#0F172A] mt-1">
                    {weather.current.relative_humidity_2m}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-2.5">
                  <div className="flex items-center justify-center gap-1 text-xs font-medium text-[#B45309]">
                    <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.windSpeed}</span>
                  </div>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#0F172A] mt-1">
                    {Math.round(weather.current.wind_speed_10m)} km/h
                  </p>
                </div>
                <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-2.5">
                  <div className="flex items-center justify-center gap-1 text-xs font-medium text-[#047857]">
                    <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.rainChance}</span>
                  </div>
                  <p className="text-base font-semibold font-mono tabular-nums text-[#0F172A] mt-1">
                    {todayRainProb}%
                  </p>
                </div>
              </div>

              {/* Field Advisory */}
              <div
                className={`rounded-xl border p-3.5 space-y-1.5 ${
                  sprayStatus === 'warn'
                    ? 'border-[#FCD34D] bg-[#FFFBEB]'
                    : 'border-[#BBF7D0] bg-[#F0FDF4]'
                }`}
              >
                <p
                  className={`text-xs font-bold ${
                    sprayStatus === 'warn' ? 'text-[#92400E]' : 'text-[#166534]'
                  }`}
                >
                  {t.fieldAdvisoryTitle}
                </p>
                <p className="text-xs text-[#1E293B] leading-relaxed">{sprayAdvisory}</p>
                <p className="text-xs text-[#475569] leading-relaxed">{irrigationAdvisory}</p>
              </div>

              {/* 5-Day Compact Row */}
              <div>
                <p className="text-xs font-medium text-[#475569] mb-2">{t.forecast5Day}</p>
                <div className="grid grid-cols-5 gap-2">
                  {weather.daily.time.slice(1, 6).map((day, idx) => {
                    const realIdx = idx + 1;
                    return (
                      <div
                        key={day}
                        className="rounded-lg border border-[#DCEAF4] bg-[#F8FBFE] px-1.5 py-2 text-center"
                      >
                        <p className="text-[11px] font-medium text-[#475569] truncate">
                          {formatShortDay(day, lang)}
                        </p>
                        <p className="text-xs font-semibold font-mono tabular-nums text-[#0F172A] mt-1">
                          {Math.round(weather.daily.temperature_2m_max[realIdx])}°/
                          {Math.round(weather.daily.temperature_2m_min[realIdx])}°
                        </p>
                        <p className="text-[11px] font-semibold font-mono tabular-nums text-[#0284C7] mt-0.5">
                          {weather.daily.precipitation_probability_max[realIdx]}%
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Essential Tools Grid with Distinct Color Identity */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-semibold text-[#132219]">{t.quickToolsHeading}</h2>
          <p className="text-xs text-[#4A584E]">{t.advisoryBanner}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              id: 'crops' as TabId,
              title: t.navCrops,
              desc: t.quickCropDesc,
              icon: Sprout,
              meta: `${districts.length} Districts`,
              iconBg: 'bg-[#DCFCE7] text-[#15803D]',
              cardBorder: 'border-[#CFE3D2] hover:border-[#15803D]',
              actionText: 'text-[#15803D]',
            },
            {
              id: 'calculator' as TabId,
              title: t.navCalculator,
              desc: t.quickCalcDesc,
              icon: Calculator,
              meta: 'Bigha · Kattha · Acre',
              iconBg: 'bg-[#FEF3C7] text-[#B45309]',
              cardBorder: 'border-[#EFE2C2] hover:border-[#D97706]',
              actionText: 'text-[#B45309]',
            },
            {
              id: 'health' as TabId,
              title: t.navHealth,
              desc: t.quickHealthDesc,
              icon: Stethoscope,
              meta: 'Photo Check · Guide · AI',
              iconBg: 'bg-[#CCFBF1] text-[#0F766E]',
              cardBorder: 'border-[#C6E8E2] hover:border-[#0F766E]',
              actionText: 'text-[#0F766E]',
            },
            {
              id: 'schemes' as TabId,
              title: t.navSchemes,
              desc: t.quickSchemesDesc,
              icon: Landmark,
              meta: 'Central & Bihar Govt',
              iconBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
              cardBorder: 'border-[#CFDFF5] hover:border-[#1D4ED8]',
              actionText: 'text-[#1D4ED8]',
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className={`group text-left bg-white border ${tool.cardBorder} rounded-2xl p-5 flex flex-col justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]`}
              >
                <div className="space-y-3">
                  <div className={`w-11 h-11 rounded-xl ${tool.iconBg} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#5B6B60]">{tool.meta}</p>
                    <h3 className="text-base font-semibold text-[#132219]">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-[#4A584E] leading-relaxed">{tool.desc}</p>
                  </div>
                </div>
                <div className={`inline-flex items-center gap-1.5 text-sm font-semibold ${tool.actionText}`}>
                  <span>{t.openTool}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

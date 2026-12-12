import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { GOV_SCHEMES } from '../data/agriData';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types';

interface SchemesDirectoryProps {
  t: TranslationDictionary;
  lang: Language;
}

type LevelFilter = 'all' | 'central' | 'bihar';
type CategoryFilter = 'all' | 'income' | 'insurance' | 'credit' | 'inputs';

export function SchemesDirectory({ t, lang }: SchemesDirectoryProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GOV_SCHEMES.filter((s) => {
      if (levelFilter !== 'all' && s.level !== levelFilter) return false;
      if (categoryFilter !== 'all' && s.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        s.title[lang].toLowerCase().includes(q) ||
        s.title.en.toLowerCase().includes(q) ||
        s.benefit[lang].toLowerCase().includes(q) ||
        s.documents[lang].toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter, categoryFilter, lang]);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219] [text-wrap:balance]">
          {t.schemesTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#4A584E] max-w-2xl">{t.schemesSubtitle}</p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-[#CFDFF5] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-[#1D4ED8] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.schemesSearchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-[#BFDBFE] bg-[#F8FAFC] pl-10 pr-4 py-2 text-sm text-[#132219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#EFF6FF] border border-[#DBEAFE] p-1 rounded-xl">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'central', label: t.filterCentral },
                { id: 'bihar', label: t.filterBihar },
              ] as Array<{ id: LevelFilter; label: string }>
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setLevelFilter(btn.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === btn.id
                    ? 'bg-[#1D4ED8] text-white shadow-xs'
                    : 'text-[#1E3A8A] hover:bg-white/70'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E2E8F0]">
          {(
            [
              { id: 'all', label: t.filterAll },
              { id: 'income', label: t.filterIncome },
              { id: 'insurance', label: t.filterInsurance },
              { id: 'credit', label: t.filterCredit },
              { id: 'inputs', label: t.filterInputs },
            ] as Array<{ id: CategoryFilter; label: string }>
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat.id
                  ? 'bg-[#133A24] text-white border-[#133A24]'
                  : 'bg-[#F7F8F5] text-[#37453C] border-[#E2E7DF] hover:border-[#15803D]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E7DF] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#4A584E]">{t.noSchemesFound}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((scheme) => {
            const isBihar = scheme.level === 'bihar';
            return (
              <article
                key={scheme.id}
                className={`bg-white border rounded-2xl p-6 flex flex-col justify-between gap-5 ${
                  isBihar ? 'border-[#F3E2B3]' : 'border-[#CFDFF5]'
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        isBihar ? 'text-[#B45309]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {isBihar ? t.filterBihar : t.filterCentral} ·{' '}
                      <span className="font-normal text-[#5B6B60]">{scheme.agency[lang]}</span>
                    </p>
                    <h2 className="text-lg font-bold text-[#132219] mt-1">{scheme.title[lang]}</h2>
                  </div>

                  <dl className="space-y-3 text-sm border-t border-[#E2E7DF] pt-4">
                    <div>
                      <dt className="text-xs font-semibold text-[#15803D]">{t.schemeBenefitLabel}</dt>
                      <dd className="text-[#37453C] mt-0.5 leading-relaxed">
                        {scheme.benefit[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#132219]">
                        {t.schemeEligibilityLabel}
                      </dt>
                      <dd className="text-[#4A584E] mt-0.5 leading-relaxed">
                        {scheme.eligibility[lang]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#132219]">{t.schemeDocsLabel}</dt>
                      <dd className="text-[#4A584E] mt-0.5 leading-relaxed">
                        {scheme.documents[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-2 border-t border-[#ECEFE9] flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#5B6B60] truncate">
                    {scheme.officialUrl.replace('https://', '')}
                  </span>
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isBihar
                        ? 'bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E]'
                        : 'bg-[#DBEAFE] hover:bg-[#BFDBFE] text-[#1E40AF]'
                    }`}
                  >
                    <span>{t.schemeVisitPortal}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

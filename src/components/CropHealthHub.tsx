import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { BookOpen, Camera, MessageSquare, Search, Send, Trash2 } from 'lucide-react';
import { CROP_PROBLEMS } from '../data/agriData';
import { TranslationDictionary } from '../data/translations';
import { ChatMessage, DiagnosisResult, District, Language } from '../types';

interface CropHealthHubProps {
  t: TranslationDictionary;
  lang: Language;
  selectedDistrict: District;
}

type HealthSubTab = 'photo' | 'library' | 'assistant';

export function CropHealthHub({ t, lang, selectedDistrict }: CropHealthHubProps) {
  const [subTab, setSubTab] = useState<HealthSubTab>('photo');

  // Photo diagnosis state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [cropName, setCropName] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string>('');
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [diagError, setDiagError] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);

  // Library search state
  const [libraryQuery, setLibraryQuery] = useState<string>('');

  // Assistant chat state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setDiagError('Please select an image smaller than 5 MB.');
      return;
    }

    setDiagError(null);
    setMimeType(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setImagePreview(result);
      const commaIdx = result.indexOf(',');
      setImageBase64(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setImagePreview(null);
    setImageBase64(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageBase64 && !symptoms.trim()) {
      setDiagError(t.uploadPhotoPrompt);
      return;
    }

    setAnalyzing(true);
    setDiagError(null);
    setDiagnosis(null);

    try {
      const res = await fetch('/api/analyze-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          cropName: cropName.trim() || undefined,
          symptoms: symptoms.trim() || undefined,
          language: lang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDiagError(data.error || 'Failed to analyze crop issue.');
      } else {
        setDiagnosis(data as DiagnosisResult);
      }
    } catch {
      setDiagError('Network error while contacting crop analysis service.');
    } finally {
      setAnalyzing(false);
    }
  };

  const filteredProblems = CROP_PROBLEMS.filter((item) => {
    const q = libraryQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title[lang].toLowerCase().includes(q) ||
      item.crop[lang].toLowerCase().includes(q) ||
      item.symptoms[lang].toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q)
    );
  });

  const sendChatMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput('');
    setChatError(null);
    setChatLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
          language: lang,
          district: `${selectedDistrict.name.en}, ${selectedDistrict.state.en}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setChatError(data.error || 'Unable to get an answer right now.');
      } else {
        setMessages((prev) => [
          ...prev,
          { id: `m-${Date.now()}`, role: 'model', text: data.reply || '' },
        ]);
      }
    } catch {
      setChatError('Network error while contacting Krishi Mitra assistant.');
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#132219] [text-wrap:balance]">
          {t.healthTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#4A584E] max-w-2xl">{t.healthSubtitle}</p>
      </div>

      {/* Sub-navigation segmented tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#E6EFE9] border border-[#CBE0D3] rounded-xl w-full sm:w-fit">
        {[
          { id: 'photo' as HealthSubTab, label: t.tabPhotoDiagnosis, icon: Camera },
          { id: 'library' as HealthSubTab, label: t.tabDiseaseLibrary, icon: BookOpen },
          { id: 'assistant' as HealthSubTab, label: t.tabKrishiAssistant, icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#0F766E] text-white shadow-xs'
                  : 'text-[#37453C] hover:text-[#0F766E]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mode 1: Photo Disease Diagnosis */}
      {subTab === 'photo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleAnalyze}
            className="lg:col-span-5 bg-white border border-[#E2E7DF] rounded-2xl p-6 space-y-5"
          >
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#132219]">{t.uploadPhotoPrompt}</p>
              <p className="text-xs text-[#5B6B60]">{t.uploadPhotoHint}</p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
                id="crop-photo-input"
              />

              {imagePreview ? (
                <div className="space-y-3 pt-2">
                  <div className="relative rounded-xl overflow-hidden border border-[#E2E7DF] bg-[#F7F8F5]">
                    <img
                      src={imagePreview}
                      alt="Uploaded crop leaf preview"
                      className="w-full h-52 object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={clearPhoto}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.removePhotoBtn}</span>
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="crop-photo-input"
                  className="mt-2 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#5EEAD4] bg-[#F0FDFA] hover:bg-[#CCFBF1]/60 p-8 text-center cursor-pointer transition-colors"
                >
                  <Camera className="w-7 h-7 text-[#0F766E]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[#132219]">{t.choosePhotoBtn}</span>
                </label>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="diag-crop-name" className="block text-xs font-semibold text-[#132219]">
                {t.cropNameOptional}
              </label>
              <input
                id="diag-crop-name"
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="Paddy / Wheat / Potato..."
                className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-white px-3.5 py-2 text-sm text-[#132219]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="diag-symptoms" className="block text-xs font-semibold text-[#132219]">
                {t.symptomsInputLabel}
              </label>
              <textarea
                id="diag-symptoms"
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder={t.symptomsPlaceholder}
                className="w-full rounded-xl border border-[#CBD5C8] bg-white px-3.5 py-2.5 text-sm text-[#132219]"
              />
            </div>

            {diagError && (
              <div className="rounded-xl border border-[#F3D4D4] bg-[#FEF6F6] px-4 py-3 text-xs font-medium text-[#991B1B]">
                {diagError}
              </div>
            )}

            <button
              type="submit"
              disabled={analyzing}
              className="min-h-[44px] w-full rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              {analyzing ? t.analyzingLabel : t.analyzeCropBtn}
            </button>
          </form>

          {/* Diagnosis Output */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7DF] rounded-2xl p-6 space-y-5">
            {analyzing ? (
              <div className="space-y-4 py-8" aria-busy="true">
                <div className="h-6 w-52 bg-[#ECEFE9] rounded animate-pulse" />
                <div className="h-4 w-full bg-[#ECEFE9] rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-[#ECEFE9] rounded animate-pulse" />
                <div className="h-24 w-full bg-[#ECEFE9] rounded-xl animate-pulse" />
                <p className="text-xs text-[#5B6B60]">{t.analyzingLabel}</p>
              </div>
            ) : diagnosis ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2E7DF]">
                  <div>
                    <p className="text-xs text-[#5B6B60]">{t.diagnosisResultTitle}</p>
                    <h2 className="text-xl font-bold text-[#132219] mt-0.5">
                      {diagnosis.conditionName}
                    </h2>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      diagnosis.severityLevel === 'High'
                        ? 'text-[#B91C1C]'
                        : diagnosis.severityLevel === 'Moderate'
                        ? 'text-[#B45309]'
                        : 'text-[#15803D]'
                    }`}
                  >
                    {diagnosis.severityLabel}
                  </span>
                </div>

                <p className="text-sm text-[#37453C] leading-relaxed">{diagnosis.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[#132219]">{t.observationsLabel}</h3>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-[#4A584E]">
                      {diagnosis.observations.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[#132219]">{t.organicStepsLabel}</h3>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-[#4A584E]">
                      {diagnosis.organicAndCulturalSteps.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[#132219]">{t.chemicalGuidanceLabel}</h3>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-[#4A584E]">
                      {diagnosis.chemicalGuidance.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-[#132219]">{t.preventionTipsLabel}</h3>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-[#4A584E]">
                      {diagnosis.preventionTips.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="text-xs text-[#4A584E] bg-[#F7F8F5] border border-[#E2E7DF] rounded-xl p-3.5 leading-relaxed">
                  {diagnosis.expertDisclaimer}
                </p>
              </div>
            ) : (
              <div className="py-10 text-center space-y-2">
                <p className="text-base font-semibold text-[#132219]">{t.diagnosisResultTitle}</p>
                <p className="text-sm text-[#5B6B60] max-w-md mx-auto">
                  {t.uploadPhotoPrompt}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mode 2: Educational Crop Problems Library */}
      {subTab === 'library' && (
        <div className="space-y-6">
          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-[#5B6B60] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={libraryQuery}
              onChange={(e) => setLibraryQuery(e.target.value)}
              placeholder={t.librarySearchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-[#CBD5C8] bg-white pl-10 pr-4 py-2 text-sm text-[#132219]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProblems.map((problem) => (
              <article
                key={problem.id}
                className="bg-white border border-[#E2E7DF] rounded-2xl p-6 space-y-4"
              >
                <div>
                  <p className="text-xs text-[#5B6B60]">
                    {problem.crop[lang]} · {problem.season[lang]} ·{' '}
                    <span className="font-semibold text-[#B45309]">
                      {problem.severityLabel[lang]}
                    </span>
                  </p>
                  <h2 className="text-lg font-bold text-[#132219] mt-1">{problem.title[lang]}</h2>
                </div>

                <div className="space-y-3 text-sm border-t border-[#E2E7DF] pt-4">
                  <div>
                    <p className="text-xs font-semibold text-[#132219]">{t.librarySymptoms}</p>
                    <p className="text-[#4A584E] mt-0.5 leading-relaxed">
                      {problem.symptoms[lang]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#132219]">{t.libraryPrevention}</p>
                    <p className="text-[#4A584E] mt-0.5 leading-relaxed">
                      {problem.preventiveSteps[lang]}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#132219]">{t.libraryManagement}</p>
                    <p className="text-[#4A584E] mt-0.5 leading-relaxed">
                      {problem.management[lang]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Mode 3: Krishi Mitra AI Assistant */}
      {subTab === 'assistant' && (
        <div className="bg-white border border-[#E2E7DF] rounded-2xl p-5 sm:p-6 space-y-5 max-w-4xl">
          <div className="space-y-3 border-b border-[#E2E7DF] pb-4">
            <p className="text-sm text-[#4A584E]">{t.assistantIntro}</p>
            <div className="flex flex-wrap gap-2">
              {[t.quickQuestion1, t.quickQuestion2, t.quickQuestion3].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendChatMessage(q)}
                  className="min-h-[40px] text-left rounded-xl border border-[#DCE6D8] bg-[#F4F8F2] hover:bg-[#E7F0E3] px-3.5 py-2 text-xs font-medium text-[#132219] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 min-h-[240px] max-h-[420px] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F0FDF4] border border-[#BBF7D0] text-[#132219]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="text-xs text-[#5B6B60] px-1">{t.assistantThinking}</div>
            )}
          </div>

          {chatError && (
            <div className="rounded-xl border border-[#F3D4D4] bg-[#FEF6F6] px-4 py-2.5 text-xs font-medium text-[#991B1B]">
              {chatError}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChatMessage(chatInput);
            }}
            className="flex items-center gap-2 pt-2 border-t border-[#E2E7DF]"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={t.assistantPlaceholder}
              className="min-h-[44px] flex-1 rounded-xl border border-[#CBD5C8] bg-[#F7F8F5] px-4 py-2 text-sm text-[#132219] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:opacity-50 text-white px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.assistantSend}</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

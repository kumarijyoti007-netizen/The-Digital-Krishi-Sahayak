import { Language } from '../types';

export function describeWeatherCode(code: number, lang: Language): string {
  const labels: Record<string, { en: string; hi: string; bn: string }> = {
    clear: { en: 'Clear sky', hi: 'साफ आसमान', bn: 'পরিষ্কার আকাশ' },
    partlyCloudy: { en: 'Partly cloudy', hi: 'आंशिक बादल', bn: 'আংশিক মেঘলা' },
    fog: { en: 'Fog / Mist', hi: 'कोहरा / धुंध', bn: 'কুয়াশা' },
    drizzle: { en: 'Light drizzle', hi: 'हल्की बूंदाबांदी', bn: 'হালকা গুঁড়ি গুঁড়ি বৃষ্টি' },
    rain: { en: 'Rain', hi: 'बारिश', bn: 'বৃষ্টি' },
    heavyRain: { en: 'Heavy rain', hi: 'तेज बारिश', bn: 'ভারী বৃষ্টি' },
    thunder: { en: 'Thunderstorm', hi: 'आंधी-तूफान', bn: 'বজ্রসহ বৃষ্টি' },
  };

  if (code === 0) return labels.clear[lang];
  if (code >= 1 && code <= 3) return labels.partlyCloudy[lang];
  if (code === 45 || code === 48) return labels.fog[lang];
  if (code >= 51 && code <= 57) return labels.drizzle[lang];
  if ((code >= 61 && code <= 65) || (code >= 80 && code <= 82)) {
    return code === 65 || code === 82 ? labels.heavyRain[lang] : labels.rain[lang];
  }
  if (code >= 95) return labels.thunder[lang];
  return labels.partlyCloudy[lang];
}

export function formatShortDay(isoDate: string, lang: Language): string {
  const date = new Date(`${isoDate}T00:00:00`);
  const locale = lang === 'hi' ? 'hi-IN' : lang === 'bn' ? 'bn-IN' : 'en-IN';
  return date.toLocaleDateString(locale, { weekday: 'short', day: 'numeric' });
}

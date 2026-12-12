import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getLanguageName(lang: string): string {
  if (lang === 'hi') return 'Hindi (Devanagari script, clear simple rural-friendly wording)';
  if (lang === 'bn') return 'Bengali (Bengali script, clear simple rural-friendly wording)';
  return 'English (clear, plain everyday wording)';
}

function mapGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw === 'GEMINI_API_KEY_MISSING') {
    return {
      status: 503,
      message: 'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('403') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'API key was rejected by Gemini. Please verify your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI service rate limit reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: 'Unable to process AI request right now. Please try again.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/weather', async (req: Request, res: Response) => {
    const lat = Number(req.query.lat);
    const lon = Number(req.query.lon);

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      res.status(400).json({ error: 'Valid latitude and longitude coordinates are required.' });
      return;
    }

    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', lat.toFixed(4));
      url.searchParams.set('longitude', lon.toFixed(4));
      url.searchParams.set(
        'current',
        'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m'
      );
      url.searchParams.set(
        'daily',
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max'
      );
      url.searchParams.set('timezone', 'Asia/Kolkata');
      url.searchParams.set('forecast_days', '6');

      const upstream = await fetch(url.toString());
      if (!upstream.ok) {
        res.status(502).json({ error: 'Weather provider returned an error.' });
        return;
      }
      const data = await upstream.json();
      res.json(data);
    } catch {
      res.status(502).json({ error: 'Failed to reach weather forecast service.' });
    }
  });

  app.post('/api/analyze-crop', async (req: Request, res: Response) => {
    const { imageBase64, mimeType, cropName, symptoms, language } = req.body ?? {};

    if (!imageBase64 && (!symptoms || typeof symptoms !== 'string' || !symptoms.trim())) {
      res.status(400).json({ error: 'Please upload a crop photo or describe the visible symptoms.' });
      return;
    }

    if (imageBase64 && (typeof imageBase64 !== 'string' || imageBase64.length > 8_000_000)) {
      res.status(400).json({ error: 'Image is too large or invalid. Please choose an image under 5 MB.' });
      return;
    }

    try {
      const ai = getAiClient();
      const targetLang = getLanguageName(language);

      const parts: Array<{ inlineData: { mimeType: string; data: string } } | { text: string }> = [];

      if (imageBase64) {
        const allowedMime = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mimeType)
          ? mimeType
          : 'image/jpeg';
        parts.push({
          inlineData: {
            mimeType: allowedMime,
            data: imageBase64,
          },
        });
      }

      const promptText = [
        `Analyze the crop health issue for a rural farmer in Bihar / Eastern India.`,
        cropName ? `Farmer selected crop: ${String(cropName).slice(0, 80)}.` : '',
        symptoms ? `Farmer described symptoms: ${String(symptoms).slice(0, 600)}.` : '',
        `Respond completely in ${targetLang}.`,
        `Keep instructions practical, safe, and clear for small and marginal farmers.`,
        `Always mention consulting the local Krishi Vigyan Kendra (KVK) or agricultural extension officer before applying chemical pesticides.`,
      ]
        .filter(Boolean)
        .join(' ');

      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts },
        config: {
          systemInstruction:
            'You are an agricultural plant-health advisor supporting rural farmers in Bihar, Jharkhand, and West Bengal. Provide accurate, cautious, practical crop problem identification and safe management guidance without making guaranteed yield claims.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              conditionName: {
                type: Type.STRING,
                description: 'Likely disease, pest, or nutrient deficiency name in the target language.',
              },
              severityLevel: {
                type: Type.STRING,
                description: 'One of: Low, Moderate, High (always use one of these exact English tokens for severityLevel).',
              },
              severityLabel: {
                type: Type.STRING,
                description: 'Human-readable severity label translated into the target language.',
              },
              summary: {
                type: Type.STRING,
                description: '2-3 sentence clear summary of what is visible and why it happens.',
              },
              observations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Key visual symptoms or indicators observed.',
              },
              organicAndCulturalSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Immediate non-chemical, cultural, or organic field actions.',
              },
              chemicalGuidance: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'General treatment options to verify with local KVK or agri-officer.',
              },
              preventionTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Steps to prevent spread to neighboring plots or future seasons.',
              },
              expertDisclaimer: {
                type: Type.STRING,
                description: 'Short reminder in the target language to confirm with local Krishi Vigyan Kendra.',
              },
            },
            required: [
              'conditionName',
              'severityLevel',
              'severityLabel',
              'summary',
              'observations',
              'organicAndCulturalSteps',
              'chemicalGuidance',
              'preventionTips',
              'expertDisclaimer',
            ],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const { messages, language, district } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'A question or message history is required.' });
      return;
    }

    const sanitizedHistory = messages
      .slice(-10)
      .filter(
        (m: unknown): m is { role: 'user' | 'model'; text: string } =>
          typeof m === 'object' &&
          m !== null &&
          ('role' in m && (m.role === 'user' || m.role === 'model')) &&
          'text' in m &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        parts: [{ text: m.text.slice(0, 1500) }],
      }));

    if (sanitizedHistory.length === 0) {
      res.status(400).json({ error: 'Please enter a valid farming question.' });
      return;
    }

    try {
      const ai = getAiClient();
      const targetLang = getLanguageName(language);
      const locationContext = district ? `The farmer is asking regarding ${String(district).slice(0, 60)}.` : '';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: sanitizedHistory,
        config: {
          systemInstruction: [
            'You are Krishi Mitra, an informational digital farming assistant built for small and marginal farmers in rural Bihar, Jharkhand, and West Bengal.',
            `Always reply strictly in ${targetLang}.`,
            locationContext,
            'Keep answers practical, structured in short bullet points or plain paragraphs, and easy to read on mobile phones.',
            'Cover topics like crop selection, sowing timing, irrigation, soil care, cost estimation, and government schemes.',
            'Do not invent fake local prices or claim guaranteed yield increases; remind the farmer that this guidance supports decisions and they should consult their local Krishi Vigyan Kendra (KVK) or Block Agriculture Office for final chemical dosages or official scheme verification.',
          ]
            .filter(Boolean)
            .join(' '),
        },
      });

      res.json({ reply: response.text ?? '' });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Digital Krishi Sahayak server listening on http://localhost:${PORT}`);
  });
}

startServer();

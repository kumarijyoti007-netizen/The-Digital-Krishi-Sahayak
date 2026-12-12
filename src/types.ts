export type Language = 'en' | 'hi' | 'bn';

export type TabId = 'overview' | 'crops' | 'calculator' | 'health' | 'schemes';

export type SoilType = 'alluvial' | 'clay' | 'sandy_loam' | 'black_regur';

export type Season = 'kharif' | 'rabi' | 'zaid';

export type IrrigationAccess = 'assured' | 'limited' | 'rainfed';

export interface LocalizedText {
  en: string;
  hi: string;
  bn: string;
}

export interface District {
  id: string;
  name: LocalizedText;
  state: LocalizedText;
  regionGroup: 'bihar' | 'jharkhand' | 'west_bengal';
  lat: number;
  lon: number;
  primarySoils: SoilType[];
  agroZone: LocalizedText;
}

export interface CropInfo {
  id: string;
  name: LocalizedText;
  category: LocalizedText;
  seasons: Season[];
  soils: SoilType[];
  irrigation: IrrigationAccess[];
  durationDays: string;
  seedRateKgPerAcre: number;
  sowingWindow: LocalizedText;
  waterRequirement: LocalizedText;
  expectedYieldQuintalPerAcre: [number, number];
  indicativePricePerQuintal: number;
  defaultCostsPerAcre: {
    landPrep: number;
    seeds: number;
    fertilizer: number;
    irrigation: number;
    protection: number;
    labor: number;
  };
  advisory: LocalizedText;
}

export interface CropProblemGuide {
  id: string;
  crop: LocalizedText;
  title: LocalizedText;
  season: LocalizedText;
  severityLabel: LocalizedText;
  symptoms: LocalizedText;
  preventiveSteps: LocalizedText;
  management: LocalizedText;
}

export interface GovScheme {
  id: string;
  level: 'central' | 'bihar';
  category: 'income' | 'insurance' | 'credit' | 'inputs';
  title: LocalizedText;
  agency: LocalizedText;
  benefit: LocalizedText;
  eligibility: LocalizedText;
  documents: LocalizedText;
  officialUrl: string;
}

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    precipitation_sum: number[];
    wind_speed_10m_max: number[];
  };
}

export interface SavedCostEstimate {
  id: string;
  createdAt: string;
  cropId: string;
  cropLabel: string;
  areaValue: number;
  areaUnit: 'acre' | 'bigha' | 'kattha';
  totalCost: number;
  estimatedRevenue: number;
  netMargin: number;
}

export interface DiagnosisResult {
  conditionName: string;
  severityLevel: 'Low' | 'Moderate' | 'High';
  severityLabel: string;
  summary: string;
  observations: string[];
  organicAndCulturalSteps: string[];
  chemicalGuidance: string[];
  preventionTips: string[];
  expertDisclaimer: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

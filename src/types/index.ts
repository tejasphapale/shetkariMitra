export type Lang = 'en' | 'mr';

export type CropCategory =
  | 'vegetable' | 'fruit' | 'cereal' | 'pulse' | 'oilseed' | 'cash';

export type Season = 'kharif' | 'rabi' | 'summer' | 'all';

export interface Crop {
  id: string;
  nameEn: string;
  nameMr: string;
  category: CropCategory;
  season: Exclude<Season, 'all'>[];
  image: string;
  soil: string;
  soilMr: string;
  climate: string;
  climateMr: string;
  sowing: string;
  sowingMr: string;
  harvest: string;
  harvestMr: string;
  irrigation: string;
  irrigationMr: string;
  stages: { en: string; mr: string }[];
  challenges: { en: string; mr: string }[];
  tips: { en: string; mr: string }[];
  seedRatePerAcre?: number; // kg per acre (approx, demo)
  waterMmPerSeason?: number;
}

export interface Scheme {
  id: string;
  name: string;
  ministry: string;
  description: string;
  descriptionMr: string;
  eligibility: string[];
  benefits: string[];
  documents: string[];
  website: string;
  category: 'income' | 'insurance' | 'credit' | 'infrastructure' | 'soil';
}

export interface Article {
  id: string;
  title: string;
  titleMr: string;
  category: string;
  excerpt: string;
  excerptMr: string;
  content: { heading: string; headingMr: string; body: string; bodyMr: string }[];
  readTime: number;
  tags: string[];
  image?: string;
}

export interface MarketCrop {
  id: string;
  nameEn: string;
  nameMr: string;
  unit: string;
  markets: { name: string; min: number; max: number; modal: number }[];
  trend: number[]; // 7-day modal price trend (demo)
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: number;
  mode?: 'local' | 'live';
  suggestions?: string[];
}

export interface HourlyPoint {
  time: string;
  temp: number;
  precipProb: number;
  weatherCode: number;
  wind: number;
}

export interface ForecastDay {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precip: number;
  precipProb: number;
  wind: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDir: number;
    weatherCode: number;
    isDay: boolean;
    precipitation: number;
    time: string;
  };
  hourly: HourlyPoint[];
  daily: ForecastDay[];
  locationName: string;
}

export interface Reminder {
  id: string;
  text: string;
  date: string;
  done: boolean;
}

export interface GeoResult {
  name: string;
  country: string;
  admin1: string;
  latitude: number;
  longitude: number;
}

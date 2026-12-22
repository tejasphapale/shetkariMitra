import type { Season } from '../types';

export function formatINR(n: number): string {
  return '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

export function formatDate(iso: string, lang: 'en' | 'mr' = 'en'): string {
  const d = new Date(iso);
  return d.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

// Rough season by month for Maharashtra: Kharif Jun-Oct, Rabi Nov-Mar, Summer Apr-May
export function currentSeason(): Exclude<Season, 'all'> {
  const m = new Date().getMonth() + 1;
  if (m >= 6 && m <= 10) return 'kharif';
  if (m >= 11 || m <= 3) return 'rabi';
  return 'summer';
}

export function seasonLabel(s: Season, lang: 'en' | 'mr'): string {
  const map: Record<Season, { en: string; mr: string }> = {
    kharif: { en: 'Kharif', mr: 'खरीप' },
    rabi: { en: 'Rabi', mr: 'रब्बी' },
    summer: { en: 'Summer', mr: 'उन्हाळा' },
    all: { en: 'All seasons', mr: 'सर्व हंगाम' },
  };
  return map[s][lang];
}

export function categoryLabel(cat: string, lang: 'en' | 'mr'): string {
  const map: Record<string, { en: string; mr: string }> = {
    vegetable: { en: 'Vegetable', mr: 'भाजीपाला' },
    fruit: { en: 'Fruit', mr: 'फळ' },
    cereal: { en: 'Cereal', mr: 'धान्य' },
    pulse: { en: 'Pulse', mr: 'डाळ' },
    oilseed: { en: 'Oilseed', mr: 'तेलबिया' },
    cash: { en: 'Cash crop', mr: 'नगदी पिक' },
    'modern-techniques': { en: 'Modern techniques', mr: 'आधुनिक तंत्रे' },
    'organic-farming': { en: 'Organic farming', mr: 'सेंद्रिय शेती' },
    'soil-management': { en: 'Soil management', mr: 'माती व्यवस्थापन' },
    'water-conservation': { en: 'Water conservation', mr: 'पाणी बचत' },
    'drip-irrigation': { en: 'Drip irrigation', mr: 'ड्रिप सिंचाई' },
    'crop-cultivation': { en: 'Crop cultivation', mr: 'पिक लागवड' },
    'agri-technology': { en: 'Agri technology', mr: 'कृषी तंत्रज्ञान' },
    'sustainable-farming': { en: 'Sustainable farming', mr: 'शाश्वत शेती' },
  };
  const key = cat.toLowerCase().replace(/\s+/g, '-');
  return map[key]?.[lang] ?? cat;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

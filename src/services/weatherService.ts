import type { ForecastDay, GeoResult, HourlyPoint, WeatherData } from '../types';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export const DEFAULT_LOCATION = { name: 'Sangamner, Maharashtra', lat: 19.7569, lon: 74.5783 };

export interface Place {
  name: string;
  lat: number;
  lon: number;
}

export async function searchLocations(query: string): Promise<GeoResult[]> {
  if (!query.trim()) return [];
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Geocoding failed');
  const data = await res.json();
  return (data.results ?? []).map((r: Record<string, unknown>) => ({
    name: String(r.name),
    country: String(r.country ?? ''),
    admin1: (r.admin1 as string) ?? '',
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
  }));
}

export async function getWeather(lat: number, lon: number, locationName: string): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m',
    hourly: 'temperature_2m,precipitation_probability,weather_code,wind_speed_10m',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset',
    timezone: 'auto',
    forecast_days: '7',
  });
  const res = await fetch(`${FORECAST_URL}?${params}`);
  if (!res.ok) throw new Error('Weather request failed');
  const d = await res.json();

  const hourly: HourlyPoint[] = (d.hourly?.time ?? []).map((t: string, i: number) => ({
    time: t,
    temp: d.hourly.temperature_2m[i],
    precipProb: d.hourly.precipitation_probability?.[i] ?? 0,
    weatherCode: d.hourly.weather_code[i],
    wind: d.hourly.wind_speed_10m[i],
  }));

  const daily: ForecastDay[] = (d.daily?.time ?? []).map((t: string, i: number) => ({
    date: t,
    weatherCode: d.daily.weather_code[i],
    tempMax: d.daily.temperature_2m_max[i],
    tempMin: d.daily.temperature_2m_min[i],
    precip: d.daily.precipitation_sum[i],
    precipProb: d.daily.precipitation_probability_max?.[i] ?? 0,
    wind: d.daily.wind_speed_10m_max[i],
    sunrise: d.daily.sunrise[i],
    sunset: d.daily.sunset[i],
  }));

  const c = d.current ?? {};
  return {
    current: {
      temp: c.temperature_2m ?? 0,
      feelsLike: c.apparent_temperature ?? 0,
      humidity: c.relative_humidity_2m ?? 0,
      windSpeed: c.wind_speed_10m ?? 0,
      windDir: c.wind_direction_10m ?? 0,
      weatherCode: c.weather_code ?? 0,
      isDay: c.is_day === 1,
      precipitation: c.precipitation ?? 0,
      time: c.time ?? '',
    },
    hourly,
    daily,
    locationName,
  };
}

export function weatherLabel(code: number, lang: 'en' | 'mr'): { icon: string; label: string } {
  const table: Record<number, { icon: string; en: string; mr: string }> = {
    0: { icon: 'sun', en: 'Clear sky', mr: 'साफ' },
    1: { icon: 'sun', en: 'Mainly clear', mr: 'बहुतेक साफ' },
    2: { icon: 'cloud-sun', en: 'Partly cloudy', mr: 'अंशतः ढगाळ' },
    3: { icon: 'cloud', en: 'Overcast', mr: 'पूर्ण ढगाळ' },
    45: { icon: 'cloud-fog', en: 'Fog', mr: 'धुकट' },
    48: { icon: 'cloud-fog', en: 'Icy fog', mr: 'हिम धुकट' },
    51: { icon: 'cloud-drizzle', en: 'Light drizzle', mr: 'हलका ड्रिझल' },
    53: { icon: 'cloud-drizzle', en: 'Drizzle', mr: 'ड्रिझल' },
    55: { icon: 'cloud-drizzle', en: 'Dense drizzle', mr: 'जास्त ड्रिझल' },
    56: { icon: 'cloud-snow', en: 'Freezing drizzle', mr: 'हिम द्रव' },
    57: { icon: 'cloud-snow', en: 'Freezing drizzle', mr: 'हिम द्रव' },
    61: { icon: 'cloud-rain', en: 'Light rain', mr: 'हलका पाऊस' },
    63: { icon: 'cloud-rain', en: 'Rain', mr: 'पाऊस' },
    65: { icon: 'cloud-rain', en: 'Heavy rain', mr: 'जोरदार पाऊस' },
    66: { icon: 'cloud-snow', en: 'Freezing rain', mr: 'हिम पाऊस' },
    67: { icon: 'cloud-snow', en: 'Freezing rain', mr: 'हिम पाऊस' },
    71: { icon: 'snowflake', en: 'Light snow', mr: 'हलकी हिमवर्षा' },
    73: { icon: 'snowflake', en: 'Snow', mr: 'हिमवर्षा' },
    75: { icon: 'snowflake', en: 'Heavy snow', mr: 'जोरदार हिमवर्षा' },
    77: { icon: 'snowflake', en: 'Snow grains', mr: 'हिम कण' },
    80: { icon: 'cloud-showers', en: 'Light showers', mr: 'हलक्या सरी' },
    81: { icon: 'cloud-showers', en: 'Showers', mr: 'सरी' },
    82: { icon: 'cloud-showers', en: 'Violent showers', mr: 'तीव्र सरी' },
    85: { icon: 'cloud-snow', en: 'Snow showers', mr: 'हिम सरी' },
    86: { icon: 'cloud-snow', en: 'Snow showers', mr: 'हिम सरी' },
    95: { icon: 'cloud-lightning', en: 'Thunderstorm', mr: 'पावसाळी वादळ' },
    96: { icon: 'cloud-lightning', en: 'Thunderstorm with hail', mr: 'पाऊस वादळ' },
    99: { icon: 'cloud-lightning', en: 'Thunderstorm with hail', mr: 'पाऊस वादळ' },
  };
  const l = table[code] ?? { icon: 'cloud', en: 'Cloudy', mr: 'ढगाळ' };
  return { icon: l.icon, label: lang === 'mr' ? l.mr : l.en };
}

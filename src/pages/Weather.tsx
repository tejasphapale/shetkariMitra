import { useEffect, useRef, useState } from 'react';
import { Droplets, MapPin, Search, Wind } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { useWeather } from '../hooks/useWeather';
import { searchLocations, weatherLabel, DEFAULT_LOCATION } from '../services/weatherService';
import type { GeoResult } from '../types';
import { PageHeader, WeatherIcon, Spinner, DemoBadge } from '../components/common/ui';
import { formatDateShort, formatTime } from '../utils/format';
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function Weather() {
  const { t, lang } = useLanguage();
  const { location, setLocation } = useApp();
  const { data, loading, error } = useWeather(location.lat, location.lon, location.name);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<GeoResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setShowResults(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  async function doSearch() {
    if (!q.trim()) return;
    setSearching(true);
    try {
      const r = await searchLocations(q);
      setResults(r);
      setShowResults(true);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }

  function pickPlace(g: GeoResult) {
    setLocation({ name: `${g.name}, ${g.admin1 || g.country}`, lat: g.latitude, lon: g.longitude });
    setShowResults(false);
    setQ('');
  }

  const tempChart = data?.hourly.slice(0, 24).map((h, i) => ({ i, temp: h.temp, label: i % 3 === 0 ? formatTime(h.time) : '' })) ?? [];
  const rainChart = data?.hourly.slice(0, 24).map((h, i) => ({ i, prob: h.precipProb, label: i % 3 === 0 ? formatTime(h.time) : '' })) ?? [];

  // Farming awareness cards
  const alerts = data
    ? [
        {
          key: 'weather.rainAlert',
          icon: Droplets,
          level: data.daily.slice(0, 3).some((d) => d.precipProb > 60) ? 'warn' : 'ok',
          text: data.daily.slice(0, 3).some((d) => d.precipProb > 60)
            ? (lang === 'mr' ? 'पुढील ३ दिवसांत पावसाची शक्यता जास्त — उभ्या पिकांवर लक्ष ठेवा व पाणी साचू देऊ नका.' : 'High rain chance in next 3 days — avoid waterlogging and check drainage.')
            : (lang === 'mr' ? 'पावसाची शक्यता कमी — सिंचाई वेळेवर करा.' : 'Low rain chance — plan irrigation on schedule.'),
        },
        {
          key: 'weather.heatAlert',
          icon: Wind,
          level: data.daily.some((d) => d.tempMax > 38) ? 'warn' : 'ok',
          text: data.daily.some((d) => d.tempMax > 38)
            ? (lang === 'mr' ? 'तापमान ३८°C पेक्षा जास्त — दुपारी सिंचाई टाळा, तळ कोचणी/छत नीट करा.' : 'Temperature above 38°C expected — avoid midday irrigation and provide shade.')
            : (lang === 'mr' ? 'तापमान सामान्य — नेहमीच्या कामांसाठी योग्य.' : 'Temperatures moderate — suitable for regular farm work.'),
        },
        {
          key: 'weather.windAlert',
          icon: Wind,
          level: data.daily.some((d) => d.wind > 25) ? 'warn' : 'ok',
          text: data.daily.some((d) => d.wind > 25)
            ? (lang === 'mr' ? 'जोरदार वारा अपेक्षित — फवारणी व कापणी टाळा.' : 'Strong winds expected — postpone spraying and harvesting.')
            : (lang === 'mr' ? 'वारा सौम्य — फवारणीसाठी योग्य.' : 'Mild winds — good for spraying.'),
        },
        {
          key: 'weather.irrigationAlert',
          icon: Droplets,
          level: 'info',
          text: lang === 'mr' ? 'सिंचाई नियोजन: मातीची ओल द्वारे ठरवा — कोरड्या हवामान काळात खोल पाणी देऊ नका.' : 'Irrigation planning: base scheduling on soil moisture — avoid deep watering in dry spells.',
        },
      ]
    : [];

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader
        title={t('weather.title')}
        subtitle={t('weather.subtitle')}
        action={
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-secondary" />
            <span className="text-sm font-semibold text-primary-dark">{location.name}</span>
          </div>
        }
      />

      {/* Location search */}
      <div ref={boxRef} className="relative mb-6 max-w-md">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && doSearch()}
              placeholder={t('weather.searchLocation')}
              className="w-full rounded-xl border border-primary/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary"
            />
          </div>
          <button onClick={doSearch} disabled={searching} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark disabled:opacity-50">
            {searching ? <Spinner className="text-white" /> : t('common.search')}
          </button>
        </div>
        {showResults && (
          <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-primary/10 bg-white shadow-xl">
            {results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-ink/50">{t('common.noResults')}</p>
            ) : (
              results.map((g, i) => (
                <button key={i} onClick={() => pickPlace(g)} className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition hover:bg-light">
                  <MapPin size={14} className="text-secondary" />
                  <span className="font-medium text-primary-dark">{g.name}</span>
                  <span className="text-xs text-ink/50">{g.admin1}, {g.country}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center"><Spinner /></div>
      ) : error || !data ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-800">{t('weather.error')}</p>
          <button
            onClick={() => setLocation({ ...DEFAULT_LOCATION })}
            className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white"
          >
            {t('common.retry')} · {DEFAULT_LOCATION.name}
          </button>
        </div>
      ) : (
        <>
          {/* Current */}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl bg-primary-dark p-6 text-white lg:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{data.locationName}</p>
              <div className="mt-4 flex items-center gap-4">
                <WeatherIcon icon={weatherLabel(data.current.weatherCode, lang).icon} size={52} className="text-gold" />
                <div>
                  <p className="text-5xl font-extrabold">{Math.round(data.current.temp)}°</p>
                  <p className="text-sm text-white/70">{weatherLabel(data.current.weatherCode, lang).label}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-white/10 p-3"><p className="text-[11px] text-white/60">{t('weather.feels')}</p><p className="font-bold">{Math.round(data.current.feelsLike)}°C</p></div>
                <div className="rounded-xl bg-white/10 p-3"><p className="text-[11px] text-white/60">{t('weather.humidity')}</p><p className="font-bold">{data.current.humidity}%</p></div>
                <div className="rounded-xl bg-white/10 p-3"><p className="text-[11px] text-white/60">{t('weather.precip')}</p><p className="font-bold">{data.current.precipitation} mm</p></div>
                <div className="rounded-xl bg-white/10 p-3"><p className="text-[11px] text-white/60">{t('weather.wind')}</p><p className="font-bold">{Math.round(data.current.windSpeed)} km/h</p></div>
              </div>
            </div>

            {/* 7-day forecast */}
            <div className="card p-5 lg:col-span-2">
              <h3 className="mb-3 text-sm font-bold text-primary-dark">{t('weather.forecast')}</h3>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {data.daily.map((d, i) => (
                  <div key={d.date} className={`rounded-xl p-2.5 text-center ${i === 0 ? 'bg-light' : 'bg-background'}`}>
                    <p className="text-[10px] font-bold uppercase text-ink/50">{i === 0 ? t('common.today') : formatDateShort(d.date).split(',')[0]}</p>
                    <WeatherIcon icon={weatherLabel(d.weatherCode, lang).icon} size={20} className="mx-auto mt-1.5 text-gold" />
                    <p className="mt-1 text-xs font-bold text-primary-dark">{Math.round(d.tempMax)}°</p>
                    <p className="text-[10px] text-ink/50">{Math.round(d.tempMin)}°</p>
                    <p className="text-[9px] text-blue-600">{d.precipProb}%</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-xs font-semibold text-ink/60">{lang === 'mr' ? 'तासानिहाय तापमान' : 'Hourly temperature'}</p>
                  <div className="h-28">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={tempChart}>
                        <XAxis dataKey="label" hide />
                        <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                        <Tooltip formatter={(v) => `${v}°C`} />
                        <Line type="monotone" dataKey="temp" stroke="#164B35" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold text-ink/60">{lang === 'mr' ? 'तासानिहाय पावसाची शक्यता' : 'Hourly rain probability'}</p>
                  <div className="h-28">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={rainChart}>
                        <XAxis dataKey="label" hide />
                        <YAxis hide domain={[0, 100]} />
                        <Tooltip formatter={(v) => `${v}%`} />
                        <Line type="monotone" dataKey="prob" stroke="#72A96B" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farming alerts */}
          <div className="mt-8">
            <h2 className="mb-4 text-xl font-bold text-primary-dark">{t('weather.alerts')}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {alerts.map((a) => (
                <div key={a.key} className={`rounded-2xl border p-5 ${a.level === 'warn' ? 'border-amber-300 bg-amber-50' : 'border-primary/10 bg-white'}`}>
                  <a.icon size={22} className={a.level === 'warn' ? 'text-amber-600' : 'text-secondary'} />
                  <h3 className="mt-2 text-sm font-bold text-primary-dark">{t(a.key)}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink/60">{a.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink/45">{t('weather.disclaimer')}</p>
          </div>
        </>
      )}
    </div>
  );
}

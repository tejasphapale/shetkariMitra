import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BellRing, BookOpen, Bot, Calculator, CloudSun, HandCoins, MapPin, Sprout, TrendingUp, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp, type Reminder } from '../contexts/AppContext';
import { useWeather } from '../hooks/useWeather';
import { crops } from '../data/crops';
import { schemes } from '../data/schemes';
import { getMarketCrops } from '../services/marketService';
import { weatherLabel } from '../services/weatherService';
import { currentSeason, formatDate, seasonLabel } from '../utils/format';
import { WeatherIcon, Spinner, PageHeader, EmptyState, DemoBadge } from '../components/common/ui';
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function Dashboard() {
  const { t, lang } = useLanguage();
  const { location, setLocation, savedCrops, reminders, addReminder, toggleReminder, deleteReminder } = useApp();
  const { data: weather, loading } = useWeather(location.lat, location.lon, location.name);
  const [remTitle, setRemTitle] = useState('');
  const [remDate, setRemDate] = useState('');
  const [remNote, setRemNote] = useState('');
  const [showForm, setShowForm] = useState(false);

  const season = currentSeason();
  const seasonCrops = useMemo(() => crops.filter((c) => c.season.includes(season)), [season]);
  const savedCropObjs = crops.filter((c) => savedCrops.includes(c.id));
  const market = getMarketCrops()[0];
  const trendData = useMemo(() => {
    if (!market) return [];
    return market.trend.map((v, i) => ({ day: `D${i + 1}`, price: v }));
  }, [market]);

  const upcoming = reminders.filter((r) => !r.done).sort((a, b) => a.date.localeCompare(b.date));
  const overdue = upcoming.filter((r) => r.date < new Date().toISOString().slice(0, 10));
  const future = upcoming.filter((r) => r.date >= new Date().toISOString().slice(0, 10));

  function submitReminder(e: React.FormEvent) {
    e.preventDefault();
    if (!remTitle.trim() || !remDate) return;
    addReminder({ title: remTitle.trim(), date: remDate, note: remNote.trim() || undefined });
    setRemTitle(''); setRemDate(''); setRemNote(''); setShowForm(false);
  }

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader
        title={`${t('dash.welcome')}`}
        subtitle={t('dash.subtitle')}
        action={
          <button onClick={() => setLocation({ ...location })} className="hidden" aria-hidden />
        }
      />

      {/* Top row: location + weather + season */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card-pad">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink/60">
            <MapPin size={15} className="text-secondary" /> {t('dash.location')}
          </div>
          <p className="mt-1 text-lg font-bold text-primary-dark">{location.name}</p>
          <p className="text-xs text-ink/50">{location.lat.toFixed(3)}, {location.lon.toFixed(3)}</p>
          <Link to="/weather" className="mt-3 inline-block text-xs font-semibold text-secondary hover:text-primary">{t('dash.changeLocation')} →</Link>
        </div>

        <div className="card-pad lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary-dark">{t('dash.weather')} · {location.name}</h3>
            {loading && <Spinner />}
          </div>
          {weather ? (
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex items-center gap-2 rounded-xl bg-background p-3">
                <WeatherIcon icon={weatherLabel(weather.current.weatherCode, lang).icon} size={26} className="text-gold" />
                <div><p className="text-lg font-extrabold">{Math.round(weather.current.temp)}°C</p><p className="text-[11px] text-ink/50">{weatherLabel(weather.current.weatherCode, lang).label}</p></div>
              </div>
              <div className="rounded-xl bg-background p-3"><p className="text-lg font-extrabold">{weather.current.humidity}%</p><p className="text-[11px] text-ink/50">{t('dash.humidity')}</p></div>
              <div className="rounded-xl bg-background p-3"><p className="text-lg font-extrabold">{weather.current.precipitation} mm</p><p className="text-[11px] text-ink/50">{t('dash.rain')}</p></div>
              <div className="rounded-xl bg-background p-3"><p className="text-lg font-extrabold">{Math.round(weather.current.windSpeed)} km/h</p><p className="text-[11px] text-ink/50">{t('dash.wind')}</p></div>
            </div>
          ) : (
            !loading && <p className="mt-3 text-sm text-ink/50">{t('weather.error')}</p>
          )}
        </div>
      </div>

      {/* Season + crops */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card-pad">
          <div className="flex items-center gap-2">
            <CalendarDaysIcon />
            <h3 className="text-sm font-bold text-primary-dark">{t('dash.season')}</h3>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-primary">{seasonLabel(season, lang)}</p>
          <p className="mt-1 text-xs text-ink/50">{lang === 'mr' ? 'सद्याच्या महिन्यानुसार' : 'Based on current month'}</p>
        </div>
        <div className="card-pad lg:col-span-2">
          <h3 className="text-sm font-bold text-primary-dark">{t('dash.seasonCrops')}</h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {seasonCrops.slice(0, 4).map((c) => (
              <Link key={c.id} to={`/crops/${c.id}`} className="group rounded-xl border border-primary/10 p-3 transition hover:border-secondary hover:shadow-sm">
                <img src={c.image} alt={c.nameEn} className="h-14 w-full rounded-lg object-cover" loading="lazy" />
                <p className="mt-2 truncate text-xs font-bold text-primary-dark group-hover:text-primary">{lang === 'mr' ? c.nameMr : c.nameEn}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Saved crops + reminders */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card-pad">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-primary-dark"><Sprout size={16} className="text-secondary" /> {t('dash.savedCrops')}</h3>
            <Link to="/crops" className="text-xs font-semibold text-secondary">{t('common.viewAll')}</Link>
          </div>
          {savedCropObjs.length === 0 ? (
            <p className="mt-3 text-sm text-ink/50">{t('dash.noSavedCrops')}</p>
          ) : (
            <div className="mt-3 space-y-2">
              {savedCropObjs.map((c) => (
                <Link key={c.id} to={`/crops/${c.id}`} className="flex items-center gap-3 rounded-xl bg-background p-2.5 transition hover:bg-light">
                  <img src={c.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
                  <span className="text-sm font-semibold text-primary-dark">{lang === 'mr' ? c.nameMr : c.nameEn}</span>
                  <span className="ml-auto text-xs text-ink/40">{seasonLabel(c.season[0], lang)}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card-pad">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-primary-dark"><BellRing size={16} className="text-secondary" /> {t('dash.reminders')}</h3>
            <button onClick={() => setShowForm(!showForm)} className="text-xs font-semibold text-secondary hover:text-primary">+ {t('dash.addReminder')}</button>
          </div>
          {showForm && (
            <form onSubmit={submitReminder} className="mt-3 space-y-2 rounded-xl bg-background p-3">
              <input value={remTitle} onChange={(e) => setRemTitle(e.target.value)} placeholder={t('dash.reminderTitle')} className="w-full rounded-lg border border-primary/15 bg-white px-3 py-2 text-sm outline-none focus:border-primary" required />
              <input type="date" value={remDate} onChange={(e) => setRemDate(e.target.value)} className="w-full rounded-lg border border-primary/15 bg-white px-3 py-2 text-sm outline-none focus:border-primary" required />
              <input value={remNote} onChange={(e) => setRemNote(e.target.value)} placeholder={t('dash.reminderNote')} className="w-full rounded-lg border border-primary/15 bg-white px-3 py-2 text-sm outline-none focus:border-primary" />
              <button type="submit" className="w-full rounded-lg bg-primary py-2 text-sm font-bold text-white">{t('common.submit')}</button>
            </form>
          )}
          <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">
            {overdue.length > 0 && <p className="text-[11px] font-bold uppercase text-red-600">{t('dash.overdue')}</p>}
            {[...overdue, ...future].slice(0, 6).map((r: Reminder) => (
              <div key={r.id} className={`flex items-start gap-2.5 rounded-xl border p-2.5 ${r.done ? 'border-primary/5 bg-background opacity-60' : 'border-primary/10 bg-background'}`}>
                <input type="checkbox" checked={r.done} onChange={() => toggleReminder(r.id)} className="mt-1 accent-primary" aria-label={r.title} />
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold ${r.done ? 'line-through text-ink/40' : 'text-primary-dark'}`}>{r.title}</p>
                  <p className="text-[11px] text-ink/50">{formatDate(r.date)}{r.note ? ` · ${r.note}` : ''}</p>
                </div>
                <button onClick={() => deleteReminder(r.id)} className="rounded p-1 text-ink/30 hover:text-red-500" aria-label={t('dash.delete')}><Trash2 size={14} /></button>
              </div>
            ))}
            {reminders.filter((r) => !r.done).length === 0 && <p className="text-sm text-ink/50">{t('dash.noReminders')}</p>}
          </div>
        </div>
      </div>

      {/* Market + schemes + tools */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="card-pad">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-primary-dark"><TrendingUp size={16} className="text-secondary" /> {t('dash.market')}</h3>
            <DemoBadge />
          </div>
          {market && (
            <>
              <p className="mt-2 text-sm font-semibold text-primary-dark">{lang === 'mr' ? market.nameMr : market.nameEn}</p>
              <div className="mt-2 h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="day" hide />
                    <YAxis hide domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip formatter={(v) => `₹${v}/${market.unit}`} />
                    <Line type="monotone" dataKey="price" stroke="#164B35" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-ink/50">{t('market.modal')}: ₹{market.markets[0]?.modal}/{market.unit}</p>
            </>
          )}
          <Link to="/market" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-secondary">{t('dash.viewMarket')} <ArrowRight size={12} /></Link>
        </div>

        <div className="card-pad">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-primary-dark"><HandCoins size={16} className="text-secondary" /> {t('dash.schemes')}</h3>
            <Link to="/schemes" className="text-xs font-semibold text-secondary">{t('dash.viewSchemes')}</Link>
          </div>
          <ul className="mt-3 space-y-2">
            {schemes.slice(0, 3).map((s) => (
              <li key={s.id}>
                <Link to={`/schemes?scheme=${s.id}`} className="block rounded-lg bg-background p-2.5 text-sm font-medium text-primary-dark transition hover:bg-light">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-pad">
          <h3 className="flex items-center gap-2 text-sm font-bold text-primary-dark"><BookOpen size={16} className="text-secondary" /> {t('dash.quickTools')}</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { to: '/calculator', label: t('nav.calculator'), icon: Calculator },
              { to: '/assistant', label: t('nav.assistant'), icon: Bot },
              { to: '/weather', label: t('nav.weather'), icon: CloudSun },
              { to: '/learning', label: t('nav.learning'), icon: BookOpen },
            ].map((q) => (
              <Link key={q.to} to={q.to} className="card flex items-center gap-2.5 p-3 text-sm font-semibold text-primary-dark transition-all duration-200 hover:border-secondary hover:shadow-md">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><q.icon size={16} /></span>
                {q.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarDaysIcon() {
  return <Sprout size={16} className="text-secondary" />;
}

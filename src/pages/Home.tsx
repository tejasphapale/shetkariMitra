import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, BookOpen, Bot, CalendarDays, CloudSun, HandCoins, Leaf, LineChart, Umbrella, Wrench,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { useWeather } from '../hooks/useWeather';
import { crops } from '../data/crops';
import { articles } from '../data/learningResources';
import { schemes } from '../data/schemes';
import { weatherLabel } from '../services/weatherService';
import { formatDateShort, seasonLabel } from '../utils/format';
import { WeatherIcon, Spinner, DemoBadge, PageHeader } from '../components/common/ui';
import type { Season } from '../types';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=2000&auto=format&fit=crop',
];

const FEATURES = [
  { icon: Bot, key: 'home.feat1Title', dkey: 'home.feat1Desc', to: '/assistant' },
  { icon: Leaf, key: 'home.feat2Title', dkey: 'home.feat2Desc', to: '/crops' },
  { icon: CloudSun, key: 'home.feat3Title', dkey: 'home.feat3Desc', to: '/weather' },
  { icon: LineChart, key: 'home.feat4Title', dkey: 'home.feat4Desc', to: '/market' },
  { icon: Wrench, key: 'home.feat5Title', dkey: 'home.feat5Desc', to: '/calculator' },
  { icon: BookOpen, key: 'home.feat6Title', dkey: 'home.feat6Desc', to: '/learning' },
];

const SEASONS: { s: Exclude<Season, 'all'>; key: string; dkey: string; color: string }[] = [
  { s: 'kharif', key: 'home.seasonKharif', dkey: 'home.seasonKharifDesc', color: 'bg-emerald-700' },
  { s: 'rabi', key: 'home.seasonRabi', dkey: 'home.seasonRabiDesc', color: 'bg-amber-600' },
  { s: 'summer', key: 'home.seasonSummer', dkey: 'home.seasonSummerDesc', color: 'bg-orange-500' },
];

export function Home() {
  const { t, lang } = useLanguage();
  const { location } = useApp();
  const { data: weather, loading } = useWeather(location.lat, location.lon, location.name);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(id);
  }, []);

  const seasonCrops = (s: Season) => crops.filter((c) => c.season.includes(s as never)).slice(0, 4);

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        {HERO_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt="Green farmland"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === slide ? 'opacity-45' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary-dark/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary-dark/80 to-primary-dark/40" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">{t('home.heroTitle')}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{t('home.heroSub')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/calculator" className="btn-gold !px-6 !py-3 !text-[15px]">
                {t('home.ctaTools')} <ArrowRight size={17} />
              </Link>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('shetmitra-open-chat'))}
                className="btn border border-white/30 bg-white/10 px-6 py-3 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                <Bot size={17} /> {t('home.ctaAI')}
              </button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/60">
              {['nav.crops', 'nav.weather', 'nav.market', 'nav.schemes'].map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t(k)}
                </span>
              ))}
            </div>
          </div>
          {/* Slide indicators */}
          <div className="absolute bottom-6 right-6 flex gap-2 sm:right-10">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === slide ? 'w-8 bg-gold' : 'w-3 bg-white/40 hover:bg-white/70'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick info */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold text-primary-dark">{t('home.quickTitle')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Leaf, title: t('home.quickCrops'), desc: t('home.quickCropsDesc'), to: '/crops' },
            { icon: CloudSun, title: t('home.quickWeather'), desc: t('home.quickWeatherDesc'), to: '/weather' },
            { icon: BarChart3, title: t('home.quickMarket'), desc: t('home.quickMarketDesc'), to: '/market' },
            { icon: HandCoins, title: t('home.quickSchemes'), desc: t('home.quickSchemesDesc'), to: '/schemes' },
          ].map((c) => (
            <Link key={c.title} to={c.to} className="card card-pad card-hover group">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-gold"><c.icon size={21} /></span>
              <h3 className="font-bold text-primary-dark">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{c.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-secondary transition-all group-hover:gap-2.5">{t('common.learnMore')} <ArrowRight size={13} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Smart agriculture features */}
      <section className="bg-light/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold text-primary-dark sm:text-3xl">{t('home.smartTitle')}</h2>
            <p className="mt-2 text-ink/60">{t('home.smartSub')}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Link key={f.key} to={f.to} className="card card-pad card-hover group">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-gold"><f.icon size={22} /></span>
                <h3 className="font-bold text-primary-dark">{t(f.key)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t(f.dkey)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal crops */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <PageHeader title={t('home.seasonTitle')} action={<Link to="/crops" className="text-sm font-semibold text-secondary hover:text-primary">{t('common.viewAll')}</Link>} />
        <div className="grid gap-5 md:grid-cols-3">
          {SEASONS.map(({ s, key, dkey, color }) => (
            <div key={s} className="overflow-hidden card">
              <div className={`${color} px-5 py-3 text-white`}>
                <h3 className="font-bold">{t(key)}</h3>
                <p className="text-xs text-white/80">{t(dkey)}</p>
              </div>
              <ul className="divide-y divide-primary/5">
                {seasonCrops(s).map((c) => (
                  <li key={c.id}>
                    <Link to={`/crops/${c.id}`} className="flex items-center gap-3 px-5 py-3 transition hover:bg-light/50">
                      <img src={c.image} alt={c.nameEn} className="h-10 w-10 rounded-lg object-cover" loading="lazy" />
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-primary-dark">{lang === 'mr' ? c.nameMr : c.nameEn}</span>
                        <span className="text-xs text-ink/50">{seasonLabel(s, lang)}</span>
                      </span>
                      <ArrowRight size={14} className="text-ink/30" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Weather overview */}
      <section className="bg-primary-dark py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">{t('home.weatherTitle')}</h2>
              <p className="mt-1 text-sm text-white/60">{t('home.weatherSub')} · {location.name}</p>
            </div>
            <Link to="/weather" className="text-sm font-semibold text-gold hover:underline">{t('common.viewAll')}</Link>
          </div>
          {loading ? (
            <div className="flex h-32 items-center justify-center"><Spinner className="text-gold" /></div>
          ) : weather ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <WeatherIcon icon={weatherLabel(weather.current.weatherCode, lang).icon} size={36} className="text-gold" />
                  <div>
                    <p className="text-3xl font-extrabold">{Math.round(weather.current.temp)}°C</p>
                    <p className="text-sm text-white/70">{weatherLabel(weather.current.weatherCode, lang).label}</p>
                  </div>
                </div>
              </div>
              {weather.daily.slice(0, 3).map((d) => (
                <div key={d.date} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/60">{formatDateShort(d.date)}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xl font-bold">{Math.round(d.tempMax)}° / {Math.round(d.tempMin)}°</span>
                    <WeatherIcon icon={weatherLabel(d.weatherCode, lang).icon} size={22} className="text-gold" />
                  </div>
                  <p className="mt-1 text-xs text-white/60">{t('weather.precip')}: {d.precip} mm · {d.precipProb}%</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-white/10 p-4 text-sm text-white/70">{t('weather.error')}</p>
          )}
        </div>
      </section>

      {/* AI assistant preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-primary/10 bg-white p-8 shadow-sm lg:grid-cols-2 lg:p-12">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-gold"><Bot size={26} /></span>
            <h2 className="mt-4 text-2xl font-bold text-primary-dark sm:text-3xl">{t('home.aiTitle')}</h2>
            <p className="mt-2 text-ink/60">{t('home.aiSub')}</p>
            <Link to="/assistant" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark">
              {t('home.aiCta')} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="space-y-2 rounded-2xl bg-background p-5">
            {[
              'Which crops are suitable for the current season?',
              'Tell me about tomato cultivation.',
              'What are the benefits of drip irrigation?',
            ].map((q, i) => (
              <button
                key={q}
                onClick={() => window.dispatchEvent(new CustomEvent('shetmitra-open-chat'))}
                className={`flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm transition ${i % 2 ? 'ml-6 bg-white' : 'bg-white'} border border-primary/10 hover:border-secondary`}
              >
                <Bot size={14} className="shrink-0 text-secondary" /> {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="bg-light/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PageHeader title={t('home.resourcesTitle')} subtitle={t('home.resourcesSub')} action={<Link to="/learning" className="text-sm font-semibold text-secondary hover:text-primary">{t('common.viewAll')}</Link>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {articles.slice(0, 4).map((a) => (
              <Link key={a.id} to={`/learning?article=${a.id}`} className="group rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md">
                <span className="text-xs font-semibold uppercase tracking-wide text-secondary">{a.category}</span>
                <h3 className="mt-1.5 font-bold leading-snug text-primary-dark group-hover:text-primary">{lang === 'mr' ? a.titleMr : a.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-ink/60">{lang === 'mr' ? a.excerptMr : a.excerpt}</p>
                <p className="mt-3 flex items-center gap-1 text-[11px] text-ink/40"><CalendarDays size={11} /> {a.readTime} {t('common.minRead')}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Schemes highlights */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <PageHeader title={t('home.schemesTitle')} subtitle={t('home.schemesSub')} action={<Link to="/schemes" className="text-sm font-semibold text-secondary hover:text-primary">{t('common.viewAll')}</Link>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {schemes.slice(0, 3).map((s) => (
            <Link key={s.id} to={`/schemes?scheme=${s.id}`} className="card p-5 transition hover:border-secondary hover:shadow-sm">
              <span className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold/20 text-amber-700"><Umbrella size={18} /></span>
              <h3 className="font-bold leading-snug text-primary-dark">{s.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-ink/60">{lang === 'mr' ? s.descriptionMr : s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t('home.finalTitle')}</h2>
          <p className="mt-3 text-white/75">{t('home.finalSub')}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="rounded-xl bg-gold px-6 py-3 text-sm font-bold text-primary-dark transition hover:brightness-105">{t('home.finalCta')}</Link>
            <Link to="/crops" className="rounded-xl border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">{t('nav.crops')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

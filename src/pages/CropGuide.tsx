import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { crops } from '../data/crops';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { categoryLabel, seasonLabel } from '../utils/format';
import { PageHeader, SaveButton } from '../components/common/ui';
import type { CropCategory, Season } from '../types';

const CATEGORIES: (CropCategory | 'all')[] = ['all', 'vegetable', 'fruit', 'cereal', 'pulse', 'oilseed', 'cash'];
const SEASONS: (Season | 'all')[] = ['all', 'kharif', 'rabi', 'summer'];

export function CropGuide() {
  const { t, lang } = useLanguage();
  const { savedCrops, toggleSavedCrop } = useApp();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<CropCategory | 'all'>('all');
  const [season, setSeason] = useState<Season | 'all'>('all');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return crops.filter((c) => {
      if (cat !== 'all' && c.category !== cat) return false;
      if (season !== 'all' && !c.season.includes(season as Exclude<Season, 'all'>)) return false;
      if (query && !`${c.nameEn} ${c.nameMr}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [q, cat, season]);

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('crops.title')} subtitle={t('crops.subtitle')} />

      <div className="mb-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('crops.searchPlaceholder')}
            className="w-full rounded-xl border border-primary/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-primary"
            aria-label={t('crops.searchPlaceholder')}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${cat === c ? 'bg-primary text-white' : 'bg-white text-ink/60 border border-primary/15 hover:border-secondary'}`}
            >
              {c === 'all' ? t('common.all') : categoryLabel(c, lang)}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-primary/15 sm:block" />
          {SEASONS.map((s) => (
            <button
              key={s}
              onClick={() => setSeason(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${season === s ? 'bg-gold text-primary-dark' : 'bg-white text-ink/60 border border-primary/15 hover:border-secondary'}`}
            >
              {s === 'all' ? t('crops.allSeasons') : seasonLabel(s, lang)}
            </button>
          ))}
        </div>
        <p className="text-xs text-ink/50">{filtered.length} {t('crops.results')}</p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-secondary/50 bg-white/60 py-16 text-center text-ink/50">{t('common.noResults')}</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((c) => {
            const saved = savedCrops.includes(c.id);
            return (
              <div key={c.id} className="group relative overflow-hidden card transition hover:-translate-y-0.5 hover:shadow-lg">
                <Link to={`/crops/${c.id}`} className="block">
                  <div className="relative h-40 overflow-hidden">
                    <img src={c.image} alt={c.nameEn} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
                    <span className="absolute left-3 top-3 rounded-full bg-primary-dark/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      {categoryLabel(c.category, lang)}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-primary-dark">{lang === 'mr' ? c.nameMr : c.nameEn}</h3>
                    <p className="mt-0.5 text-xs text-ink/50">{c.season.map((s) => seasonLabel(s, lang)).join(' · ')}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-ink/60">{lang === 'mr' ? c.soilMr : c.soil}</p>
                  </div>
                </Link>
                <div className="absolute right-3 top-3">
                  <SaveButton saved={saved} onToggle={() => toggleSavedCrop(c.id)} label={c.nameEn} />
                </div>
                <Link to={`/crops/${c.id}`} className="flex items-center gap-1 border-t border-primary/5 px-4 py-2.5 text-xs font-semibold text-secondary hover:bg-light">
                  {t('common.learnMore')} <ArrowRight size={13} />
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

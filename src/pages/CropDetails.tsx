import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Droplets, Leaf, Printer, Ruler, Sprout, Sun, Timer } from 'lucide-react';
import { crops } from '../data/crops';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { categoryLabel, seasonLabel } from '../utils/format';
import { SaveButton, PageHeader } from '../components/common/ui';
import { useEffect } from 'react';

export function CropDetails() {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const { savedCrops, toggleSavedCrop } = useApp();
  const crop = crops.find((c) => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!crop) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary-dark">{t('common.noResults')}</h1>
        <Link to="/crops" className="mt-4 inline-block text-secondary">{t('common.back')}</Link>
      </div>
    );
  }

  const saved = savedCrops.includes(crop.id);
  const pick = (en: string, mr: string) => (lang === 'mr' ? mr : en);

  const facts = [
    { icon: Sun, label: t('crops.season'), value: crop.season.map((s) => seasonLabel(s, lang)).join(', ') },
    { icon: Sprout, label: t('crops.category'), value: categoryLabel(crop.category, lang) },
    { icon: Timer, label: t('crops.duration'), value: pick(crop.sowing, crop.sowingMr) },
    { icon: Droplets, label: t('crops.irrigation'), value: crop.irrigation ? pick(crop.irrigation, crop.irrigationMr) : '—' },
  ];

  return (
    <div className="mx-auto max-w-5xl animate-fade-up px-4 py-8 sm:px-6">
      <Link to="/crops" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/50 hover:text-primary">
        <ArrowLeft size={15} /> {t('common.back')}
      </Link>

      <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white">
        <div className="relative h-64 sm:h-80">
          <img src={crop.image} alt={crop.nameEn} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <span className="rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-dark">{categoryLabel(crop.category, lang)}</span>
              <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{pick(crop.nameEn, crop.nameMr)}</h1>
              <p className="text-sm text-white/75">{crop.season.map((s) => seasonLabel(s, lang)).join(' · ')}</p>
            </div>
            <div className="flex gap-2">
              <SaveButton saved={saved} onToggle={() => toggleSavedCrop(crop.id)} label={crop.nameEn} />
              <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur transition hover:bg-white/25">
                <Printer size={13} /> {t('common.print')}
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Facts */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-xl bg-background p-3.5">
                  <f.icon size={16} className="text-secondary" />
                  <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wide text-ink/45">{f.label}</p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-primary-dark">{f.value}</p>
                </div>
              ))}
            </div>

            <section>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-primary-dark"><Leaf size={18} className="text-secondary" /> {t('crops.soil')} & {t('crops.climate')}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-primary/10 p-4"><p className="text-xs font-bold uppercase text-ink/45">{t('crops.soil')}</p><p className="mt-1 text-sm text-ink/80">{pick(crop.soil, crop.soilMr)}</p></div>
                <div className="rounded-xl border border-primary/10 p-4"><p className="text-xs font-bold uppercase text-ink/45">{t('crops.climate')}</p><p className="mt-1 text-sm text-ink/80">{pick(crop.climate, crop.climateMr)}</p></div>
              </div>
            </section>

            <section>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-primary-dark"><Ruler size={18} className="text-secondary" /> {t('crops.stages')}</h2>
              <ol className="space-y-2">
                {crop.stages.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl bg-background p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
                    <span className="text-sm text-ink/80">{pick(s.en, s.mr)}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="mb-3 text-lg font-bold text-primary-dark">{t('crops.challenges')}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {crop.challenges.map((c, i) => (
                  <li key={i} className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{pick(c.en, c.mr)}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink/50">{t('common.disclaimer')}</p>
            </section>
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-primary/10 bg-background p-5">
              <h3 className="text-sm font-bold text-primary-dark">{t('crops.sowing')} / {t('crops.harvest')}</h3>
              <dl className="mt-3 space-y-3 text-sm">
                <div><dt className="text-xs font-semibold uppercase text-ink/45">{t('crops.sowing')}</dt><dd className="mt-0.5 text-ink/80">{pick(crop.sowing, crop.sowingMr)}</dd></div>
                <div><dt className="text-xs font-semibold uppercase text-ink/45">{t('crops.harvest')}</dt><dd className="mt-0.5 text-ink/80">{pick(crop.harvest, crop.harvestMr)}</dd></div>
                {crop.seedRatePerAcre && <div><dt className="text-xs font-semibold uppercase text-ink/45">{t('crops.seedRate')}</dt><dd className="mt-0.5 text-ink/80">{crop.seedRatePerAcre} kg/acre</dd></div>}
                {crop.waterMmPerSeason && <div><dt className="text-xs font-semibold uppercase text-ink/45">{t('weather.precip')}</dt><dd className="mt-0.5 text-ink/80">~{crop.waterMmPerSeason} mm/season</dd></div>}
              </dl>
            </div>
            <div className="rounded-2xl bg-primary p-5 text-white">
              <h3 className="font-bold">{t('crops.tips')}</h3>
              <ul className="mt-3 space-y-2.5">
                {crop.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-sm text-white/85">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" /> {pick(tip.en, tip.mr)}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

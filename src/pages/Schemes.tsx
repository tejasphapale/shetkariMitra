import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, FileText, Search } from 'lucide-react';
import { schemes } from '../data/schemes';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { PageHeader, SaveButton } from '../components/common/ui';
import type { Scheme } from '../types';

const CATS: (Scheme['category'] | 'all')[] = ['all', 'income', 'insurance', 'credit', 'soil', 'infrastructure'];

const CAT_LABELS: Record<string, { en: string; mr: string }> = {
  income: { en: 'Income support', mr: 'उत्पन्न आधार' },
  insurance: { en: 'Insurance', mr: 'विमा' },
  credit: { en: 'Credit', mr: 'कर्ज' },
  soil: { en: 'Soil health', mr: 'माती आरोग्य' },
  infrastructure: { en: 'Infrastructure', mr: 'पायाभूत सुविधा' },
  all: { en: 'All', mr: 'सर्व' },
};

export function Schemes() {
  const { lang, t } = useLanguage();
  const { savedSchemes, toggleSavedScheme } = useApp();
  const [params] = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Scheme['category'] | 'all'>('all');
  const [openId, setOpenId] = useState<string | null>(params.get('scheme'));

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return schemes.filter((s) => {
      if (cat !== 'all' && s.category !== cat) return false;
      if (query && !`${s.name} ${s.description} ${s.descriptionMr} ${s.ministry}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [q, cat]);

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('schemes.title')} subtitle={t('schemes.subtitle')} />

      <div className="mb-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('schemes.search')} className="w-full rounded-xl border border-primary/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary" />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${cat === c ? 'bg-primary text-white' : 'bg-white text-ink/60 border border-primary/15 hover:border-secondary'}`}>
              {lang === 'mr' ? CAT_LABELS[c].mr : CAT_LABELS[c].en}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((s) => {
          const open = openId === s.id;
          const saved = savedSchemes.includes(s.id);
          return (
            <div key={s.id} className="overflow-hidden card">
              <button onClick={() => setOpenId(open ? null : s.id)} className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-light/40" aria-expanded={open}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-amber-700"><FileText size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-primary-dark">{s.name}</span>
                  <span className="block truncate text-xs text-ink/50">{s.ministry}</span>
                </span>
                <span className="hidden rounded-full bg-light px-2.5 py-1 text-[10px] font-bold uppercase text-primary sm:inline">{lang === 'mr' ? CAT_LABELS[s.category].mr : CAT_LABELS[s.category].en}</span>
                <SaveButton saved={saved} onToggle={() => toggleSavedScheme(s.id)} label={s.name} />
              </button>
              {open && (
                <div className="border-t border-primary/10 px-5 pb-5 pt-4">
                  <p className="text-sm leading-relaxed text-ink/75">{lang === 'mr' ? s.descriptionMr : s.description}</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-secondary">{t('schemes.eligibility')}</h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink/75">{s.eligibility.map((e, i) => <li key={i} className="flex gap-2"><span className="text-secondary">•</span>{e}</li>)}</ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-secondary">{t('schemes.benefits')}</h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink/75">{s.benefits.map((b, i) => <li key={i} className="flex gap-2"><span className="text-secondary">•</span>{b}</li>)}</ul>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-secondary">{t('schemes.documents')}</h4>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink/75">{s.documents.map((d, i) => <li key={i} className="flex gap-2"><span className="text-secondary">•</span>{d}</li>)}</ul>
                    </div>
                  </div>
                  <a href={s.website} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark">
                    {t('common.officialLink')} <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="rounded-2xl border border-dashed border-secondary/50 bg-white/60 py-12 text-center text-ink/50">{t('common.noResults')}</p>}
      <p className="mt-6 rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs text-amber-900">{t('schemes.note')}</p>
    </div>
  );
}

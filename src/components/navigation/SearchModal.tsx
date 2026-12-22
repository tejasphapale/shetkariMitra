import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Search, Sprout, X } from 'lucide-react';
import { articles } from '../../data/learningResources';
import { crops } from '../../data/crops';
import { schemes } from '../../data/schemes';
import { useLanguage } from '../../contexts/LanguageContext';

interface Hit {
  type: 'crop' | 'article' | 'scheme' | 'page';
  id: string;
  title: string;
  subtitle?: string;
  to: string;
}

const PAGES = [
  { to: '/', en: 'Home', mr: 'मुख्यपृष्ठ' },
  { to: '/dashboard', en: 'Farmer Dashboard', mr: 'शेतकरी डॅशबोर्ड' },
  { to: '/assistant', en: 'AI Assistant', mr: 'AI सहाय्यक' },
  { to: '/crops', en: 'Smart Crop Guide', mr: 'पिक मार्गदर्शक' },
  { to: '/weather', en: 'Weather & Alerts', mr: 'हवामान व सूचना' },
  { to: '/market', en: 'Market Explorer', mr: 'बाजार दर्शक' },
  { to: '/schemes', en: 'Government Schemes', mr: 'सरकारी योजना' },
  { to: '/calculator', en: 'Farming Calculator', mr: 'शेती कॅल्क्युलेटर' },
  { to: '/learning', en: 'Learning Hub', mr: 'शिक्षण केंद्र' },
  { to: '/about', en: 'About Us', mr: 'आमच्याबद्दल' },
  { to: '/contact', en: 'Contact Us', mr: 'संपर्क' },
];

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, t } = useLanguage();
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQ('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '/' && !open && !(e.target as HTMLElement)?.closest('input,textarea')) {
        e.preventDefault();
        onOpen();
      }
    };
    function onOpen() {
      /* handled by parent via custom event */
    }
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [open, onClose]);

  const results = useMemo<Hit[]>(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 2) return [];
    const hits: Hit[] = [];
    crops.forEach((c) => {
      if (`${c.nameEn} ${c.nameMr}`.toLowerCase().includes(query)) {
        hits.push({ type: 'crop', id: c.id, title: lang === 'mr' ? c.nameMr : c.nameEn, subtitle: c.category, to: `/crops/${c.id}` });
      }
    });
    articles.forEach((a) => {
      if (`${a.title} ${a.titleMr} ${a.excerpt}`.toLowerCase().includes(query)) {
        hits.push({ type: 'article', id: a.id, title: lang === 'mr' ? a.titleMr : a.title, subtitle: a.category, to: `/learning?article=${a.id}` });
      }
    });
    schemes.forEach((s) => {
      if (`${s.name} ${s.description} ${s.descriptionMr}`.toLowerCase().includes(query)) {
        hits.push({ type: 'scheme', id: s.id, title: s.name, subtitle: 'Government scheme', to: `/schemes?scheme=${s.id}` });
      }
    });
    PAGES.forEach((p) => {
      if (`${p.en} ${p.mr}`.toLowerCase().includes(query)) {
        hits.push({ type: 'page', id: p.to, title: lang === 'mr' ? p.mr : p.en, to: p.to });
      }
    });
    return hits.slice(0, 12);
  }, [q, lang]);

  if (!open) return null;

  const iconFor = (type: Hit['type']) =>
    type === 'crop' ? <Sprout size={15} /> : type === 'article' ? <FileText size={15} /> : <Search size={15} />;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-primary-dark/50 p-4 pt-[10vh]" role="dialog" aria-modal="true" aria-label={t('search.title')} onClick={onClose}>
      <div className="w-full max-w-xl animate-chat-in rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-primary/10 px-4 py-3">
          <Search size={18} className="text-secondary" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
            aria-label={t('search.title')}
          />
          <button onClick={onClose} className="rounded-lg p-1 text-ink/50 hover:bg-light" aria-label={t('common.close')}>
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {q.trim().length >= 2 && results.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-ink/50">{t('search.noResults')}</p>
          )}
          {results.map((h) => (
            <button
              key={h.type + h.id}
              onClick={() => {
                onClose();
                navigate(h.to);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-light"
            >
              <span className="text-secondary">{iconFor(h.type)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-primary-dark">{h.title}</span>
                {h.subtitle && <span className="block truncate text-xs text-ink/50">{h.subtitle}</span>}
              </span>
              <span className="text-[10px] font-semibold uppercase text-ink/40">
                {h.type === 'crop' ? t('search.crops') : h.type === 'article' ? t('search.articles') : h.type === 'scheme' ? t('search.schemes') : t('search.pages')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

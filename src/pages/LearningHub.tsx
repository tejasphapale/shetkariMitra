import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, CalendarDays, Search } from 'lucide-react';
import { articles } from '../data/learningResources';
import { useLanguage } from '../contexts/LanguageContext';
import { useApp } from '../contexts/AppContext';
import { categoryLabel } from '../utils/format';
import { PageHeader, SaveButton } from '../components/common/ui';

const CATS = [
  'all', 'Modern farming techniques', 'Organic farming', 'Soil management', 'Water conservation',
  'Drip irrigation', 'Crop cultivation', 'Agricultural technology', 'Sustainable farming',
];

export function LearningHub() {
  const { lang, t } = useLanguage();
  const { savedArticles, toggleSavedArticle, isArticleSaved } = useApp();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const articleId = params.get('article');
  const article = articles.find((a) => a.id === articleId);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (cat !== 'all' && a.category !== cat) return false;
      if (query && !`${a.title} ${a.titleMr} ${a.excerpt} ${a.excerptMr}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [q, cat]);

  if (article) {
    const related = articles.filter((a) => a.id !== article.id && (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))).slice(0, 3);
    return (
      <article className="mx-auto max-w-3xl animate-fade-up px-4 py-8 sm:px-6">
        <button onClick={() => setParams({})} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/50 hover:text-primary">
          <ArrowLeft size={15} /> {t('learn.backToHub')}
        </button>
        <span className="rounded-full bg-light px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">{article.category}</span>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-primary-dark sm:text-4xl">{lang === 'mr' ? article.titleMr : article.title}</h1>
        <p className="mt-2 flex items-center gap-3 text-sm text-ink/50">
          <span className="flex items-center gap-1"><CalendarDays size={13} /> {article.readTime} {t('common.minRead')}</span>
          <SaveButton saved={isArticleSaved(article.id)} onToggle={() => toggleSavedArticle(article.id)} />
        </p>
        {article.image && (
          <img src={article.image} alt={lang === 'mr' ? article.titleMr : article.title} className="mt-5 h-56 w-full rounded-2xl object-cover sm:h-72" />
        )}
        <div className="mt-6 space-y-6">
          {article.content.map((sec, i) => (
            <section key={i}>
              <h2 className="text-xl font-bold text-primary-dark">{lang === 'mr' ? sec.headingMr : sec.heading}</h2>
              <p className="mt-2 leading-relaxed text-ink/75">{lang === 'mr' ? sec.bodyMr : sec.body}</p>
            </section>
          ))}
        </div>
        {related.length > 0 && (
          <div className="mt-10 border-t border-primary/10 pt-6">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink/50">{t('learn.related')}</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {related.map((a) => (
                <button key={a.id} onClick={() => setParams({ article: a.id })} className="rounded-xl border border-primary/10 bg-white p-4 text-left transition hover:border-secondary">
                  <p className="text-xs font-semibold text-secondary">{a.category}</p>
                  <p className="mt-1 line-clamp-2 text-sm font-bold text-primary-dark">{lang === 'mr' ? a.titleMr : a.title}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </article>
    );
  }

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('learn.title')} subtitle={t('learn.subtitle')} />
      <div className="mb-6 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('learn.search')} className="w-full rounded-xl border border-primary/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary" />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${cat === c ? 'bg-primary text-white' : 'bg-white text-ink/60 border border-primary/15 hover:border-secondary'}`}>
              {c === 'all' ? t('common.all') : categoryLabel(c, lang)}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-secondary/50 bg-white/60 py-12 text-center text-ink/50">{t('common.noResults')}</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <div key={a.id} className="group flex flex-col overflow-hidden card p-0 transition hover:-translate-y-0.5 hover:shadow-md">
              {a.image && (
                <div className="h-36 overflow-hidden">
                  <img src={a.image} alt={lang === 'mr' ? a.titleMr : a.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-light px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary">{a.category}</span>
                <SaveButton saved={isArticleSaved(a.id)} onToggle={() => toggleSavedArticle(a.id)} label={a.title} />
              </div>
              <h3 className="mt-3 font-bold leading-snug text-primary-dark group-hover:text-primary">{lang === 'mr' ? a.titleMr : a.title}</h3>
              <p className="mt-1.5 line-clamp-3 flex-1 text-sm text-ink/60">{lang === 'mr' ? a.excerptMr : a.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[11px] text-ink/40"><BookOpen size={11} /> {a.readTime} {t('common.minRead')}</span>
                <button onClick={() => setParams({ article: a.id })} className="text-xs font-bold text-secondary hover:text-primary">{t('learn.readArticle')} →</button>
              </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

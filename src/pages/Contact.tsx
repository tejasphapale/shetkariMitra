import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHeader } from '../components/common/ui';

export function Contact() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', category: 'general', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = t('contact.error');
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = t('contact.error');
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <CheckCircle2 size={56} className="text-secondary" />
        <h1 className="mt-4 text-2xl font-bold text-primary-dark">{t('contact.success')}</h1>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', category: 'general', message: '' }); }} className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white">
          {t('common.submit')}
        </button>
      </div>
    );
  }

  const cats = [
    ['general', t('contact.catGeneral')],
    ['bug', t('contact.catBug')],
    ['suggestion', t('contact.catSuggestion')],
    ['other', t('contact.catOther')],
  ] as const;

  return (
    <div className="mx-auto max-w-4xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <form onSubmit={submit} className="card p-6" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('contact.name')} *</span>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
              {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('contact.email')} ({t('common.optional')})</span>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
              {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('contact.category')}</span>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
              {cats.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label className="mt-4 block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('contact.message')} *</span>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={6} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
            {errors.message && <span className="mt-1 block text-xs text-red-600">{errors.message}</span>}
          </label>
          <button type="submit" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-dark">
            <Send size={15} /> {t('contact.send')}
          </button>
        </form>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-primary p-6 text-white">
            <MapPin size={22} className="text-gold" />
            <h3 className="mt-2 font-bold">ShetMitra AI</h3>
            <p className="mt-1 text-sm text-white/75">{lang === 'mr' ? 'संगमनेर, महाराष्ट्र, भारत' : 'Sangamner, Maharashtra, India'}</p>
            <p className="mt-1 text-sm text-white/75">Sangamner College Technofest 2026–27</p>
          </div>
          <div className="card p-6">
            <Mail size={20} className="text-secondary" />
            <p className="mt-2 text-sm text-ink/60">{t('common.disclaimer')}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

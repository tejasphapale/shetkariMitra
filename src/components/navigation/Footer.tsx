import { Link } from 'react-router-dom';
import { Sprout, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-20 overflow-hidden bg-primary-dark text-white/75">
      <div className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative mx-auto max-w-[1400px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-primary-dark">
                <Sprout size={21} strokeWidth={2.2} />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">ShetMitra AI</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{t('footer.tagline')}</p>
            <div className="mt-5 space-y-1.5 text-xs text-white/55">
              <p className="flex items-center gap-1.5"><MapPin size={12} className="text-gold" /> Sangamner, Maharashtra, India</p>
              <p className="flex items-center gap-1.5"><Mail size={12} className="text-gold" /> {t('footer.builtBy')}</p>
            </div>
          </div>
          {[
            {
              title: t('footer.quickLinks'),
              links: [
                [t('nav.dashboard'), '/dashboard'],
                [t('nav.crops'), '/crops'],
                [t('nav.weather'), '/weather'],
                [t('nav.market'), '/market'],
                [t('nav.schemes'), '/schemes'],
              ],
            },
            {
              title: t('footer.resources'),
              links: [
                [t('nav.learning'), '/learning'],
                [t('nav.calculator'), '/calculator'],
                [t('nav.assistant'), '/assistant'],
                [t('nav.about'), '/about'],
                [t('nav.contact'), '/contact'],
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{col.title}</h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="text-white/65 transition hover:text-white hover:translate-x-0.5 inline-block">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {year} ShetMitra AI · Sangamner College Technofest 2026–27 · {t('footer.rights')}</p>
          <p className="max-w-md text-center sm:text-right">{t('common.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}

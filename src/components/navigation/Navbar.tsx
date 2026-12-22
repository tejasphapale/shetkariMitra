import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bell, ChevronDown, Menu, Search, Sprout, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';

const LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/dashboard', key: 'nav.dashboard' },
  { to: '/assistant', key: 'nav.assistant' },
  { to: '/crops', key: 'nav.crops' },
  { to: '/weather', key: 'nav.weather' },
  { to: '/market', key: 'nav.market' },
  { to: '/schemes', key: 'nav.schemes' },
  { to: '/calculator', key: 'nav.calculator' },
  { to: '/learning', key: 'nav.learning' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
];

const PRIMARY = LINKS.slice(0, 6);
const MORE = LINKS.slice(6);

export function Navbar({ onOpenSearch, onOpenChat }: { onOpenSearch: () => void; onOpenChat: () => void }) {
  const { t, lang, setLang } = useLanguage();
  const { unreadCount } = useApp();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => setMoreOpen(false), [location.pathname]);
  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-primary/10 bg-surface/90 shadow-[0_4px_24px_-12px_rgb(16_43_32/0.25)]'
          : 'border-transparent bg-surface/70'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-2 px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2" aria-label="ShetMitra AI home">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-dark text-gold shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Sprout size={18} strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-primary-dark">ShetMitra</span>
            <span className="hidden text-[8px] font-bold uppercase tracking-[0.22em] text-secondary sm:block">AI · Agriculture</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="ml-4 hidden items-center gap-0.5 xl:flex" aria-label="Main">
          {PRIMARY.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-ink-soft hover:bg-light hover:text-primary-dark'
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-all duration-200 ${
                moreOpen || MORE.some((l) => location.pathname === l.to)
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-ink-soft hover:bg-light hover:text-primary-dark'
              }`}
              aria-expanded={moreOpen}
            >
              {lang === 'mr' ? 'अधिक' : 'More'}
              <ChevronDown size={13} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full z-50 mt-1.5 w-44 overflow-hidden rounded-xl border border-primary/10 bg-surface p-1.5 shadow-lg">
                {MORE.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-[12.5px] font-semibold transition ${
                        isActive ? 'bg-primary text-white' : 'text-ink-soft hover:bg-light'
                      }`
                    }
                  >
                    {t(l.key)}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={onOpenSearch}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/15 bg-surface text-ink-soft transition hover:border-primary/40 hover:text-primary-dark md:h-8 md:w-8 lg:w-auto lg:gap-2 lg:px-3"
            aria-label={t('nav.search')}
          >
            <Search size={15} />
            <span className="hidden text-sm lg:inline">{t('nav.search')}</span>
            <kbd className="hidden rounded-md border border-primary/20 bg-background px-1.5 py-0.5 text-[10px] font-semibold text-ink/40 xl:inline">/</kbd>
          </button>

          <Link
            to="/notifications"
            className="relative rounded-lg p-2 text-ink-soft transition hover:bg-light hover:text-primary-dark"
            aria-label={t('notif.title')}
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-extrabold text-primary-dark ring-2 ring-surface">
                {unreadCount}
              </span>
            )}
          </Link>

          {/* Language segmented control */}
          <div className="flex overflow-hidden rounded-lg border border-primary/20 bg-surface p-0.5" role="group" aria-label="Language">
            {(['en', 'mr'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-md px-2 py-1 text-[11px] font-bold transition-all duration-200 ${
                  lang === l ? 'bg-primary text-white shadow-sm' : 'text-ink-soft hover:text-primary-dark'
                }`}
                aria-pressed={lang === l}
              >
                {l === 'en' ? 'EN' : 'मराठी'}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenChat}
            className="btn-gold hidden !px-3.5 !py-1.5 !text-xs sm:inline-flex"
          >
            <Sprout size={14} />
            <span className="hidden md:inline">{t('nav.askAI')}</span>
          </button>

          <button
            className="rounded-lg p-2 text-ink-soft transition hover:bg-light xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t('nav.close') : t('nav.menu')}
            aria-expanded={open}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="animate-fade-up border-t border-primary/10 bg-surface px-4 pb-5 pt-2 xl:hidden" aria-label="Mobile">
          <button
            onClick={() => {
              setOpen(false);
              onOpenSearch();
            }}
            className="input mb-3 flex items-center gap-2 !py-2.5 text-ink-soft"
          >
            <Search size={15} /> {t('nav.search')}
          </button>
          <div className="grid grid-cols-2 gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-primary text-white' : 'text-ink-soft hover:bg-light'
                  }`
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
          </div>
          <button
            onClick={() => {
              setOpen(false);
              onOpenChat();
            }}
            className="btn-primary mt-3 w-full"
          >
            <Sprout size={15} /> {t('nav.askAI')}
          </button>
        </nav>
      )}
    </header>
  );
}

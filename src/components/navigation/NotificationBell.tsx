import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { formatDate } from '../../utils/format';

export function NotificationBell() {
  const { notifications, markAllRead, unreadCount } = useApp();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative rounded-lg p-2 text-ink/70 transition hover:bg-light hover:text-primary-dark"
        aria-label={t('notif.title')}
        aria-expanded={open}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-primary-dark">
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 rounded-xl border border-primary/10 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-primary/10 px-4 py-2.5">
            <span className="text-sm font-bold text-primary-dark">{t('notif.title')}</span>
            <button onClick={markAllRead} className="flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary" title={t('notif.markRead')}>
              <CheckCheck size={14} /> {t('notif.markRead')}
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-6 text-center text-sm text-ink/50">{t('notif.empty')}</p>
            ) : (
              notifications.slice(0, 15).map((n) => (
                <div key={n.id} className={`border-b border-primary/5 px-4 py-3 ${n.read ? 'opacity-60' : ''}`}>
                  <p className="text-sm font-semibold text-primary-dark">{n.title}</p>
                  <p className="mt-0.5 text-xs text-ink/60">{n.body}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide text-ink/40">{formatDate(n.date)}</p>
                </div>
              ))
            )}
          </div>
          <Link to="/notifications" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-center text-xs font-semibold text-primary hover:bg-light">
            {t('common.viewAll')}
          </Link>
        </div>
      )}
    </div>
  );
}

import { Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHeader } from '../components/common/ui';
import { formatDate } from '../utils/format';

export function Notifications() {
  const { notifications, markAllRead } = useApp();
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader
        title={t('notif.title')}
        action={
          <button onClick={markAllRead} className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white">
            <CheckCheck size={14} /> {t('notif.markRead')}
          </button>
        }
      />
      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-secondary/50 bg-white/60 py-16 text-center text-ink/50">
          <Bell size={32} className="mx-auto mb-3 text-secondary" />
          {t('notif.empty')}
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className={`rounded-2xl border p-4 ${n.read ? 'border-primary/10 bg-white opacity-70' : 'border-primary/20 bg-light'}`}>
              <div className="flex items-start gap-3">
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${n.read ? 'bg-ink/20' : 'bg-gold'}`} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-primary-dark">{n.title}</p>
                  <p className="mt-0.5 text-sm text-ink/70">{n.body}</p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-wide text-ink/40">{formatDate(n.date)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

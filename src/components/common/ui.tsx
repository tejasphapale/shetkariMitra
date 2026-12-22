import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudRainWind, CloudSnow, CloudSun, Loader2, Snowflake, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const ICONS: Record<string, typeof Sun> = {
  sun: Sun,
  'cloud-sun': CloudSun,
  cloud: Cloud,
  'cloud-fog': CloudFog,
  'cloud-drizzle': CloudDrizzle,
  'cloud-rain': CloudRain,
  'cloud-showers': CloudRainWind,
  'cloud-snow': CloudSnow,
  'cloud-lightning': CloudLightning,
  snowflake: Snowflake,
};

export function WeatherIcon({ icon, size = 22, className = '' }: { icon: string; size?: number; className?: string }) {
  const Cmp = ICONS[icon] ?? Cloud;
  return <Cmp size={size} className={className} aria-hidden />;
}

export function Spinner({ className = '' }: { className?: string }) {
  return <Loader2 size={22} className={`animate-spin text-primary ${className}`} aria-label="Loading" />;
}

export function PageHeader({ title, subtitle, eyebrow, action }: { title: string; subtitle?: string; eyebrow?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="section-eyebrow mb-1.5">{eyebrow}</p>}
        <h1 className="section-title">{title}</h1>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = '', hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  return <div className={`card-pad ${hover ? 'card-hover' : ''} ${className}`}>{children}</div>;
}

export function DemoBadge() {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
      {t('common.demo')}
    </span>
  );
}

export function SampleNote({ children }: { children?: ReactNode }) {
  return (
    <p className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs text-amber-900">
      {children ?? 'Sample information for demonstration.'}
    </p>
  );
}

export function EmptyState({ icon, title, body, action }: { icon?: ReactNode; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-secondary/50 bg-white/60 px-6 py-12 text-center">
      {icon && <div className="mb-3 text-secondary">{icon}</div>}
      <h3 className="text-lg font-semibold text-primary-dark">{title}</h3>
      {body && <p className="mt-1 max-w-sm text-sm text-ink/60">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function SaveButton({ saved, onToggle, label }: { saved: boolean; onToggle: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={saved}
      aria-label={label ?? (saved ? 'Remove from saved' : 'Save')}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
        saved ? 'bg-gold text-primary-dark' : 'bg-light text-primary hover:bg-secondary/30'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinejoin="round" />
      </svg>
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}

import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Search, TrendingUp } from 'lucide-react';
import { getMarketCrops, getMarkets } from '../services/marketService';
import { useLanguage } from '../contexts/LanguageContext';
import { formatINR } from '../utils/format';
import { PageHeader, DemoBadge } from '../components/common/ui';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { LineChart, Line } from 'recharts';
import type { MarketCrop } from '../types';

export function Market() {
  const { lang, t } = useLanguage();
  const [params] = useSearchParams();
  const crops = getMarketCrops();
  const markets = getMarkets();
  const [q, setQ] = useState('');
  const [market, setMarket] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>(() => params.get('crop') ?? crops[0]?.id ?? '');

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return crops.filter((c) => {
      if (query && !`${c.nameEn} ${c.nameMr}`.toLowerCase().includes(query)) return false;
      if (market !== 'all' && !c.markets.some((m) => m.name === market)) return false;
      return true;
    });
  }, [q, market, crops]);

  const selected: MarketCrop | undefined = crops.find((c) => c.id === selectedId) ?? filtered[0];

  const compareData = selected
    ? selected.markets.map((m) => ({ name: m.name.replace(' Mandi', '').replace(' Nashik Lasalgaon', 'Lasalgaon'), modal: m.modal, min: m.min, max: m.max }))
    : [];

  const trendLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const trendData = selected ? selected.trend.map((v, i) => ({ day: trendLabels[i], price: v })) : [];

  return (
    <div className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader
        title={t('market.title')}
        subtitle={t('market.subtitle')}
        action={<DemoBadge />}
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('market.search')} className="w-full rounded-xl border border-primary/15 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary" />
        </div>
        <select value={market} onChange={(e) => setMarket(e.target.value)} className="rounded-xl border border-primary/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-primary" aria-label={t('market.selectMarket')}>
          <option value="all">{t('market.allMarkets')}</option>
          {markets.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Crop list */}
        <div className="space-y-3">
          {filtered.length === 0 && <p className="rounded-2xl border border-dashed border-secondary/50 bg-white/60 py-12 text-center text-ink/50">{t('common.noResults')}</p>}
          {filtered.map((c) => {
            const avg = c.markets.reduce((s, m) => s + m.modal, 0) / c.markets.length;
            const best = c.markets.reduce((a, b) => (a.modal > b.modal ? a : b));
            const isSel = selected?.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${isSel ? 'border-primary bg-light shadow-sm' : 'border-primary/10 bg-white hover:border-secondary'}`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-primary-dark">{lang === 'mr' ? c.nameMr : c.nameEn}</p>
                  <p className="text-xs text-ink/50">{c.markets.length} {t('market.selectMarket').toLowerCase()} · {t('market.modal')} ~{formatINR(avg)}/{c.unit}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">{formatINR(best.modal)}</p>
                  <p className="text-[10px] text-ink/45">{best.name}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="space-y-4">
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-primary-dark">{lang === 'mr' ? selected.nameMr : selected.nameEn}</h3>
                <DemoBadge />
              </div>
              <p className="mt-1 text-xs text-ink/50">{t('market.asOf')}: {new Date().toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN')}</p>
              <div className="mt-4 space-y-3">
                {selected.markets.map((m) => {
                  const spread = m.max - m.min;
                  return (
                    <div key={m.name} className="rounded-xl bg-background p-3.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-primary-dark">{m.name}</span>
                        <span className="font-bold text-primary">{formatINR(m.modal)}/{selected.unit}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs text-ink/60">
                        <span className="flex items-center gap-1"><ArrowDownRight size={12} className="text-emerald-600" />{formatINR(m.min)}</span>
                        <span className="flex items-center gap-1"><ArrowUpRight size={12} className="text-red-500" />{formatINR(m.max)}</span>
                        <span className="ml-auto">spread ₹{spread}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card p-5">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-primary-dark"><TrendingUp size={15} className="text-secondary" /> {t('market.trend')}</h4>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5eadf" />
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} width={45} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Line type="monotone" dataKey="price" stroke="#164B35" strokeWidth={2} dot={{ r: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-5">
              <h4 className="mb-3 text-sm font-bold text-primary-dark">{t('market.compare')}</h4>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={compareData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5eadf" />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={50} />
                    <YAxis tick={{ fontSize: 10 }} width={45} />
                    <Tooltip formatter={(v) => formatINR(Number(v))} />
                    <Bar dataKey="modal" fill="#72A96B" radius={[6, 6, 0, 0]} name={t('market.modal')} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <p className="rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs leading-relaxed text-amber-900">{t('market.note')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

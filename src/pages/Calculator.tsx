import { useMemo, useState } from 'react';
import { Calculator as CalcIcon, Droplets, Ruler, Sprout, Wallet } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { crops } from '../data/crops';
import { PageHeader } from '../components/common/ui';
import { formatINR } from '../utils/format';

// Conversion constants
const ACRE_TO_HA = 0.404686;
const HA_TO_ACRE = 2.47105;
const GUNTHA_TO_ACRE = 1 / 40; // approx in Maharashtra
const SQM_TO_ACRE = 0.000247105;
const SQFT_TO_SQM = 0.092903;

const UNITS = ['acre', 'hectare', 'guntha', 'sqm', 'sqft'] as const;
type Unit = (typeof UNITS)[number];

function toAcres(value: number, unit: Unit): number {
  switch (unit) {
    case 'acre': return value;
    case 'hectare': return value * HA_TO_ACRE;
    case 'guntha': return value * GUNTHA_TO_ACRE;
    case 'sqm': return value * SQM_TO_ACRE;
    case 'sqft': return value * SQFT_TO_SQM * SQM_TO_ACRE;
  }
}

function fromAcres(acres: number, unit: Unit): number {
  switch (unit) {
    case 'acre': return acres;
    case 'hectare': return acres * ACRE_TO_HA;
    case 'guntha': return acres / GUNTHA_TO_ACRE;
    case 'sqm': return acres / SQM_TO_ACRE;
    case 'sqft': return acres / SQM_TO_ACRE / SQFT_TO_SQM;
  }
}

const UNIT_LABEL: Record<Unit, { en: string; mr: string }> = {
  acre: { en: 'Acre', mr: 'एकर' },
  hectare: { en: 'Hectare', mr: 'हेक्टर' },
  guntha: { en: 'Guntha', mr: 'गुंठा' },
  sqm: { en: 'Sq metre', mr: 'चौ. मीटर' },
  sqft: { en: 'Sq feet', mr: 'चौ. फूट' },
};

export function Calculator() {
  const { t, lang } = useLanguage();
  const [tab, setTab] = useState<'area' | 'seed' | 'irrigation' | 'cost'>('area');

  return (
    <div className="mx-auto max-w-5xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('calc.title')} subtitle={t('calc.subtitle')} />
      <div className="mb-6 flex flex-wrap gap-2">
        {([
          ['area', Ruler, t('calc.area')],
          ['seed', Sprout, t('calc.seed')],
          ['irrigation', Droplets, t('calc.irrigation')],
          ['cost', Wallet, t('calc.cost')],
        ] as const).map(([k, Icon, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${tab === k ? 'bg-primary text-white shadow' : 'bg-white text-ink/60 border border-primary/15 hover:border-secondary'}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
      <div className="card p-6">
        {tab === 'area' && <AreaCalc lang={lang} />}
        {tab === 'seed' && <SeedCalc lang={lang} />}
        {tab === 'irrigation' && <IrrigationCalc lang={lang} />}
        {tab === 'cost' && <CostCalc lang={lang} />}
      </div>
    </div>
  );
}

function NumInput({ label, value, onChange, suffix }: { label: string; value: string; onChange: (v: string) => void; suffix?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</span>
      <div className="relative">
        <input
          type="number"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 pr-12 text-sm outline-none focus:border-primary"
        />
        {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink/40">{suffix}</span>}
      </div>
    </label>
  );
}

function Result({ label, value, unit, note }: { label: string; value: string; unit?: string; note?: string }) {
  return (
    <div className="rounded-xl bg-primary p-4 text-white">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-1 text-2xl font-extrabold">
        {value} {unit && <span className="text-sm font-semibold text-white/70">{unit}</span>}
      </p>
      {note && <p className="mt-1 text-[11px] text-white/50">{note}</p>}
    </div>
  );
}

function AreaCalc({ lang }: { lang: 'en' | 'mr' }) {
  const { t } = useLanguage();
  const [value, setValue] = useState('1');
  const [from, setFrom] = useState<Unit>('acre');
  const [to, setTo] = useState<Unit>('hectare');

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (isNaN(v) || v < 0) return null;
    const acres = toAcres(v, from);
    return { acres, converted: fromAcres(acres, to) };
  }, [value, from, to]);

  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-primary-dark"><CalcIcon size={18} className="text-secondary" /> {t('calc.area')}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumInput label={t('calc.value')} value={value} onChange={setValue} />
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('calc.from')}</span>
          <select value={from} onChange={(e) => setFrom(e.target.value as Unit)} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
            {UNITS.map((u) => <option key={u} value={u}>{lang === 'mr' ? UNIT_LABEL[u].mr : UNIT_LABEL[u].en}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('calc.to')}</span>
          <select value={to} onChange={(e) => setTo(e.target.value as Unit)} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
            {UNITS.map((u) => <option key={u} value={u}>{lang === 'mr' ? UNIT_LABEL[u].mr : UNIT_LABEL[u].en}</option>)}
          </select>
        </label>
      </div>
      {result && (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Result label={t('calc.result')} value={result.converted.toFixed(3)} unit={lang === 'mr' ? UNIT_LABEL[to].mr : UNIT_LABEL[to].en} note={`= ${result.acres.toFixed(3)} acre`} />
          <Result label="Acre" value={result.acres.toFixed(3)} unit="acre" />
          <Result label="Hectare" value={(result.acres * ACRE_TO_HA).toFixed(3)} unit="ha" />
        </div>
      )}
    </div>
  );
}

function SeedCalc({ lang }: { lang: 'en' | 'mr' }) {
  const { t } = useLanguage();
  const [cropId, setCropId] = useState(crops[0].id);
  const [area, setArea] = useState('1');
  const [rate, setRate] = useState('');

  const crop = crops.find((c) => c.id === cropId)!;
  const effectiveRate = rate !== '' ? parseFloat(rate) : (crop.seedRatePerAcre ?? 40);

  const result = useMemo(() => {
    const a = parseFloat(area);
    const r = parseFloat(rate !== '' ? rate : String(effectiveRate));
    if (isNaN(a) || a < 0 || isNaN(r) || r < 0) return null;
    const kg = a * r; // area assumed in acres
    return kg;
  }, [area, rate, effectiveRate]);

  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-primary-dark"><Sprout size={18} className="text-secondary" /> {t('calc.seed')}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/50">{t('common.crop')}</span>
          <select value={cropId} onChange={(e) => { setCropId(e.target.value); setRate(''); }} className="w-full rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
            {crops.map((c) => <option key={c.id} value={c.id}>{lang === 'mr' ? c.nameMr : c.nameEn}</option>)}
          </select>
        </label>
        <NumInput label={`${t('calc.areaInput')} (acre)`} value={area} onChange={setArea} />
        <NumInput label={t('calc.seedRate')} value={rate} onChange={setRate} suffix="kg/acre" />
      </div>
      {result !== null && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Result label={t('calc.seedResult')} value={result < 1 ? result.toFixed(3) : result.toFixed(1)} unit="kg" note={result < 1 ? (lang === 'mr' ? 'किंवा ग्रॅममध्ये' : 'or grams') : undefined} />
          <div className="rounded-xl border border-primary/10 bg-background p-4">
            <p className="text-[11px] font-semibold uppercase text-ink/50">{t('calc.seedFormula')}</p>
            <p className="mt-1 text-sm text-ink/70">{area} acre × {effectiveRate} kg/acre ≈ {result.toFixed(2)} kg</p>
          </div>
        </div>
      )}
      <p className="mt-3 text-xs text-ink/45">{t('common.disclaimer')}</p>
    </div>
  );
}

function IrrigationCalc({ lang }: { lang: 'en' | 'mr' }) {
  const { t } = useLanguage();
  const [area, setArea] = useState('1');
  const [perAcre, setPerAcre] = useState('50000');
  const [days, setDays] = useState('10');

  const result = useMemo(() => {
    const a = parseFloat(area), w = parseFloat(perAcre), d = parseFloat(days);
    if (isNaN(a) || a < 0 || isNaN(w) || w < 0 || isNaN(d) || d < 0) return null;
    return a * w * d;
  }, [area, perAcre, days]);

  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-primary-dark"><Droplets size={18} className="text-secondary" /> {t('calc.irrigation')}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumInput label={`${t('calc.areaInput')} (acre)`} value={area} onChange={setArea} />
        <NumInput label={t('calc.waterPerAcre')} value={perAcre} onChange={setPerAcre} suffix="L/day" />
        <NumInput label={t('calc.waterDays')} value={days} onChange={setDays} suffix="days" />
      </div>
      {result !== null && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Result label={t('calc.waterResult')} value={result >= 100000 ? (result / 100000).toFixed(2) : result.toLocaleString('en-IN')} unit={result >= 100000 ? 'lakh litres' : 'litres'} />
          <div className="rounded-xl border border-primary/10 bg-background p-4">
            <p className="text-[11px] font-semibold uppercase text-ink/50">{t('calc.waterFormula')}</p>
            <p className="mt-1 text-sm text-ink/70">{area} acre × {perAcre} L × {days} days = {result.toLocaleString('en-IN')} L</p>
          </div>
        </div>
      )}
      <p className="mt-3 text-xs text-ink/45">{lang === 'mr' ? 'Turkey estimate आहे — crop व season नुसार बदला.' : 'This is an estimate — adjust for your crop and season.'}</p>
    </div>
  );
}

function CostCalc({ lang }: { lang: 'en' | 'mr' }) {
  const { t } = useLanguage();
  const fields: { key: string; label: string }[] = [
    { key: 'seed', label: t('calc.costSeed') },
    { key: 'fert', label: t('calc.costFertilizer') },
    { key: 'labour', label: t('calc.costLabour') },
    { key: 'irr', label: t('calc.costIrrigation') },
    { key: 'other', label: t('calc.costOther') },
  ];
  const [vals, setVals] = useState<Record<string, string>>({ seed: '', fert: '', labour: '', irr: '', other: '' });
  const [area, setArea] = useState('1');

  const total = useMemo(() => Object.values(vals).reduce((s, v) => s + (parseFloat(v) || 0), 0), [vals]);
  const acres = parseFloat(area) || 0;
  const perAcre = acres > 0 ? total / acres : 0;
  const valid = Object.values(vals).every((v) => v === '' || (parseFloat(v) >= 0));

  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-primary-dark"><Wallet size={18} className="text-secondary" /> {t('calc.cost')}</h3>
      <div className="grid gap-4 sm:grid-cols-3">
        <NumInput label={`${t('calc.areaInput')} (acre)`} value={area} onChange={setArea} />
        {fields.map((f) => (
          <NumInput key={f.key} label={f.label} value={vals[f.key]} onChange={(v) => setVals({ ...vals, [f.key]: v })} suffix="₹" />
        ))}
      </div>
      {!valid && <p className="mt-3 text-sm text-red-600">{t('calc.invalid')}</p>}
      {valid && total > 0 && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Result label={t('calc.total')} value={formatINR(total)} />
          <Result label={t('calc.perAcre')} value={formatINR(perAcre)} unit="/acre" />
        </div>
      )}
    </div>
  );
}

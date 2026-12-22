import { Award, Bot, CloudSun, HandCoins, Leaf, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PageHeader } from '../components/common/ui';

const VALUES = [
  { icon: Target, title: 'Mission-driven', titleMr: 'ध्येयनिष्ठ' },
  { icon: Award, title: 'Verified info', titleMr: 'पडताळलेली माहिती' },
  { icon: Bot, title: 'AI-assisted', titleMr: 'AI-सहाय्यित' },
];

export function About() {
  const { t, lang } = useLanguage();
  return (
    <div className="mx-auto max-w-4xl animate-fade-up px-4 py-8 sm:px-6">
      <PageHeader title={t('about.title')} subtitle={t('about.subtitle')} />

      <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white">
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1600&auto=format&fit=crop"
          alt="Farmer working in a field"
          className="h-56 w-full object-cover sm:h-72"
        />
        <div className="p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-primary-dark">{t('about.storyTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/75">{t('about.story')}</p>

          <h2 className="mt-8 text-2xl font-bold text-primary-dark">{t('about.missionTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/75">{t('about.mission')}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl bg-background p-5 text-center">
                <v.icon size={26} className="mx-auto text-secondary" />
                <p className="mt-2 font-bold text-primary-dark">{lang === 'mr' ? v.titleMr : v.title}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-2xl font-bold text-primary-dark">{t('about.featuresTitle')}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Leaf, en: 'Crop guides for 20+ Maharashtra crops', mr: 'महाराष्ट्रातील २०+ पिकांसाठी मार्गदर्शक' },
              { icon: CloudSun, en: 'Live weather & farming alerts', mr: 'Live हवामान व शेती सूचना' },
              { icon: HandCoins, en: 'Government scheme information', mr: 'सरकारी योजना माहिती' },
              { icon: Bot, en: 'Bilingual AI farming assistant', mr: 'द्विभाषिक AI शेती सहाय्यक' },
            ].map((f) => (
              <div key={f.en} className="flex items-start gap-3 rounded-xl border border-primary/10 p-4">
                <f.icon size={20} className="mt-0.5 shrink-0 text-secondary" />
                <p className="text-sm text-ink/75">{lang === 'mr' ? f.mr : f.en}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-8 text-2xl font-bold text-primary-dark">{t('about.techTitle')}</h2>
          <p className="mt-3 leading-relaxed text-ink/75">{t('about.tech')}</p>
        </div>
      </div>
    </div>
  );
}

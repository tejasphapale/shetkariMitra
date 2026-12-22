import { useLanguage } from '../contexts/LanguageContext';
import { ChatPanel } from '../components/chatbot/ChatbotWidget';
import { isRemoteConfigured } from '../services/chatbotService';
import { PageHeader } from '../components/common/ui';
import { Bot, ShieldCheck } from 'lucide-react';

export function AIAssistant() {
  const { t } = useLanguage();
  const live = isRemoteConfigured();

  return (
    <div className="mx-auto flex max-w-5xl animate-fade-up flex-col px-4 py-8 sm:px-6">
      <PageHeader title={t('ai.title')} subtitle={t('ai.subtitle')} />
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="h-[70vh] min-h-[480px]">
          <ChatPanel embedded />
        </div>
        <aside className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-primary" />
              <h3 className="font-bold text-primary-dark">{t('ai.title')}</h3>
            </div>
            <p className="mt-2 text-sm text-ink/60">
              {live ? t('common.liveAI') : t('common.localAI')}
            </p>
            <span className={`mt-2 inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${live ? 'bg-emerald-100 text-emerald-800' : 'bg-gold/20 text-amber-800'}`}>
              {live ? 'Live AI' : 'Local KB'}
            </span>
          </div>
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-secondary" />
              <h3 className="font-bold text-primary-dark">{t('common.disclaimer')}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink/60">{t('ai.disclaimer')}</p>
          </div>
          <div className="rounded-2xl bg-primary p-5 text-white">
            <h3 className="font-bold">{t('home.aiTitle')}</h3>
            <p className="mt-1.5 text-sm text-white/75">{t('home.aiSub')}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sprout, Trash2, X } from 'lucide-react';
import { getChatResponse, getWelcome, isRemoteConfigured } from '../../services/chatbotService';
import { suggestedQuestions } from '../../data/farmingKnowledge';
import { useLanguage } from '../../contexts/LanguageContext';
import type { ChatMessage } from '../../types';

let msgId = 0;
const nextId = () => `m${++msgId}-${Date.now()}`;

function Bubble({ msg }: { msg: ChatMessage }) {
  const mine = msg.role === 'user';
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
          mine ? 'rounded-br-md bg-primary text-white' : 'rounded-bl-md border border-primary/10 bg-white text-ink'
        }`}
      >
        <p className="whitespace-pre-line">{msg.text}</p>
        {msg.mode === 'local' && (
          <p className={`mt-1.5 text-[10px] ${mine ? 'text-white/60' : 'text-ink/40'}`}>local knowledge</p>
        )}
        {msg.suggestions && msg.suggestions.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {msg.suggestions.map((s) => (
              <FollowUp key={s} text={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FollowUp({ text }: { text: string }) {
  // Rendered inside Bubble; clicking sends via a custom event the panel listens to.
  return (
    <button
      type="button"
      className="rounded-full border border-primary/25 bg-light px-2.5 py-1 text-[11px] font-medium text-primary-dark transition hover:bg-secondary/30"
      onClick={() => window.dispatchEvent(new CustomEvent('shetmitra-ask', { detail: text }))}
    >
      {text}
    </button>
  );
}

export function ChatPanel({ onClose, embedded = false }: { onClose?: () => void; embedded?: boolean }) {
  const { lang, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const liveMode = isRemoteConfigured();

  useEffect(() => {
    setMessages([
      {
        id: nextId(),
        role: 'assistant',
        text: getWelcome(lang),
        time: Date.now(),
        mode: liveMode ? 'live' : 'local',
        suggestions: suggestedQuestions[lang].slice(0, 4),
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    const fn = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (text) send(text);
    };
    window.addEventListener('shetmitra-ask', fn);
    return () => window.removeEventListener('shetmitra-ask', fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  async function send(text?: string) {
    const q = (text ?? input).trim();
    if (!q || typing) return;
    setInput('');
    const userMsg: ChatMessage = { id: nextId(), role: 'user', text: q, time: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    const res = await getChatResponse(q, lang);
    setTyping(false);
    setMessages((m) => [
      ...m,
      {
        id: nextId(),
        role: 'assistant',
        text: res.text,
        time: Date.now(),
        mode: res.source === 'remote' ? 'live' : 'local',
        suggestions: res.followUps?.length ? res.followUps : undefined,
      },
    ]);
  }

  function clearChat() {
    setMessages([
      {
        id: nextId(),
        role: 'assistant',
        text: getWelcome(lang),
        time: Date.now(),
        suggestions: suggestedQuestions[lang].slice(0, 4),
      },
    ]);
  }

  return (
    <div className={`flex h-full flex-col ${embedded ? '' : 'h-[480px] w-[350px] max-w-[calc(100vw-2rem)]'} overflow-hidden rounded-2xl border border-primary/10 bg-background`} style={{ boxShadow: 'var(--shadow-pop)' }}>
      {/* Header */}
      <div className="relative flex items-center gap-2.5 bg-gradient-to-r from-primary-dark to-primary px-3.5 py-3 text-white">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(232,185,79,0.18),transparent_55%)]" />
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold text-primary-dark shadow">
          <Bot size={18} />
        </span>
        <div className="relative min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{t('ai.title')}</p>
          <p className="flex items-center gap-1.5 text-[11px] text-white/70">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {liveMode ? t('common.liveAI') : t('common.localAI')}
          </p>
        </div>
        <button onClick={clearChat} className="rounded-lg p-1.5 text-white/70 transition hover:bg-white/15" title={t('ai.clearChat')} aria-label={t('ai.clearChat')}>
          <Trash2 size={16} />
        </button>
        {onClose && (
          <button onClick={onClose} className="rounded-lg p-1.5 text-white/70 transition hover:bg-white/15" aria-label={t('common.close')}>
            <X size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-background px-3 py-4">
        {messages.map((m) => (
          <Bubble key={m.id} msg={m} />
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-primary/10 bg-white px-4 py-3">
              <span className="typing-dot h-2 w-2 rounded-full bg-secondary" />
              <span className="typing-dot h-2 w-2 rounded-full bg-secondary" />
              <span className="typing-dot h-2 w-2 rounded-full bg-secondary" />
            </div>
          </div>
        )}
      </div>

      {/* Suggested questions (only when few messages) */}
      {messages.length <= 2 && (
        <div className="border-t border-primary/10 bg-white px-3 py-2">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink/40">{lang === 'mr' ? 'सुचवलेले प्रश्न' : 'Suggested questions'}</p>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {suggestedQuestions[lang].map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-primary/20 bg-light px-3 py-1.5 text-[11px] font-medium text-primary-dark transition hover:bg-secondary/30"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="flex items-center gap-2 border-t border-primary/10 bg-white p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('ai.placeholder')}
          className="min-w-0 flex-1 rounded-xl border border-primary/15 bg-background px-3 py-2.5 text-sm outline-none transition focus:border-primary"
          aria-label={t('ai.placeholder')}
        />
        <button
          type="submit"
          disabled={!input.trim() || typing}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primary-dark disabled:opacity-40"
          aria-label={t('common.send')}
        >
          <Send size={17} />
        </button>
      </form>
      <p className="bg-white px-3 pb-2 text-center text-[10px] leading-snug text-ink/40">{t('ai.disclaimer')}</p>
    </div>
  );
}

export function ChatbotWidget() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setOpen(true);
    window.addEventListener('shetmitra-open-chat', fn);
    return () => window.removeEventListener('shetmitra-open-chat', fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, [open]);

  // Mobile: bottom sheet; desktop: compact floating card
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-primary-dark/40 sm:items-end sm:justify-end sm:p-4 sm:pb-20"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            className="h-[78dvh] w-full animate-chat-in sm:h-[480px] sm:w-[350px]"
            onClick={(e) => e.stopPropagation()}
          >
            <ChatPanel onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? t('common.close') : t('nav.askAI')}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-gold transition-all duration-300 hover:scale-105 hover:shadow-xl"
        style={{ boxShadow: '0 10px 30px -8px rgb(22 75 53 / 0.55)' }}
      >
        {open ? <X size={20} /> : <Sprout size={22} />}
      </button>
    </>
  );
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translate, type Lang } from '../i18n/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  isMr: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('shetmitra-lang');
    return saved === 'mr' ? 'mr' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('shetmitra-lang', lang);
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (key: string) => translate(lang, key);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isMr: lang === 'mr' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

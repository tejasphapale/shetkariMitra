import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface Reminder {
  id: string;
  title: string;
  date: string; // ISO date
  note?: string;
  done: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  date: string;
  read: boolean;
}

interface AppContextValue {
  location: { name: string; lat: number; lon: number };
  setLocation: (loc: { name: string; lat: number; lon: number }) => void;
  savedCrops: string[];
  toggleSavedCrop: (id: string) => void;
  isCropSaved: (id: string) => boolean;
  savedArticles: string[];
  toggleSavedArticle: (id: string) => void;
  isArticleSaved: (id: string) => boolean;
  savedSchemes: string[];
  toggleSavedScheme: (id: string) => void;
  isSchemeSaved: (id: string) => boolean;
  reminders: Reminder[];
  addReminder: (r: Omit<Reminder, 'id' | 'done'>) => void;
  toggleReminder: (id: string) => void;
  deleteReminder: (id: string) => void;
  notifications: AppNotification[];
  markAllRead: () => void;
  unreadCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_LOCATION = { name: 'Sangamner, Maharashtra', lat: 19.7569, lon: 74.5783 };

function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function AppProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = usePersistentState('shetmitra-location', DEFAULT_LOCATION);
  const [savedCrops, setSavedCrops] = usePersistentState<string[]>('shetmitra-saved-crops', []);
  const [savedArticles, setSavedArticles] = usePersistentState<string[]>('shetmitra-saved-articles', []);
  const [savedSchemes, setSavedSchemes] = usePersistentState<string[]>('shetmitra-saved-schemes', []);
  const [reminders, setReminders] = usePersistentState<Reminder[]>('shetmitra-reminders', []);
  const [notifications, setNotifications] = usePersistentState<AppNotification[]>(
    'shetmitra-notifications',
    [
      {
        id: uid(),
        title: 'Welcome to ShetMitra AI',
        body: 'Explore crop guides, weather, market prices and government schemes — all in one place.',
        date: new Date().toISOString(),
        read: false,
      },
    ],
  );

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (id: string) =>
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const value = useMemo<AppContextValue>(
    () => ({
      location,
      setLocation,
      savedCrops,
      toggleSavedCrop: toggle(setSavedCrops),
      isCropSaved: (id) => savedCrops.includes(id),
      savedArticles,
      toggleSavedArticle: toggle(setSavedArticles),
      isArticleSaved: (id) => savedArticles.includes(id),
      savedSchemes,
      toggleSavedScheme: toggle(setSavedSchemes),
      isSchemeSaved: (id) => savedSchemes.includes(id),
      reminders,
      addReminder: (r) => setReminders((prev) => [...prev, { ...r, id: uid(), done: false }]),
      toggleReminder: (id) =>
        setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r))),
      deleteReminder: (id) => setReminders((prev) => prev.filter((r) => r.id !== id)),
      notifications,
      markAllRead: () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
      unreadCount: notifications.filter((n) => !n.read).length,
    }),
    [location, savedCrops, savedArticles, savedSchemes, reminders, notifications],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

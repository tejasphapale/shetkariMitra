import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/navigation/Footer';
import { Sidebar } from '../components/navigation/Sidebar';
import { SearchModal } from '../components/navigation/SearchModal';
import { ChatbotWidget } from '../components/chatbot/ChatbotWidget';

export function MainLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key === '/' && !target.closest('input,textarea,[contenteditable]')) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', fn);
    return () => document.removeEventListener('keydown', fn);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenSearch={() => setSearchOpen(true)} onOpenChat={() => window.dispatchEvent(new CustomEvent('shetmitra-open-chat'))} />
      <main className="flex-1">
        {isHome ? (
          <Outlet />
        ) : (
          <div className="sidebar-shell pt-6">
            <Sidebar />
            <div className="sidebar-content">
              <Outlet />
            </div>
          </div>
        )}
      </main>
      <Footer />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ChatbotWidget />
    </div>
  );
}

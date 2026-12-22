import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Bell, BookOpen, Bot, Calculator, CloudSun, FolderOpen, HandCoins, Home,
  LayoutDashboard, LineChart, PanelLeftClose, PanelLeftOpen, Sprout, User,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';

interface Item {
  to: string;
  key: string;
  icon: typeof Home;
  end?: boolean;
}

const GROUPS: { label: string; labelMr: string; items: Item[] }[] = [
  {
    label: 'Farming',
    labelMr: 'शेती',
    items: [
      { to: '/', key: 'nav.home', icon: Home, end: true },
      { to: '/dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
      { to: '/crops', key: 'nav.crops', icon: Sprout },
      { to: '/weather', key: 'nav.weather', icon: CloudSun },
      { to: '/market', key: 'nav.market', icon: LineChart },
      { to: '/schemes', key: 'nav.schemes', icon: HandCoins },
    ],
  },
  {
    label: 'Tools',
    labelMr: 'साधने',
    items: [
      { to: '/assistant', key: 'nav.assistant', icon: Bot },
      { to: '/calculator', key: 'nav.calculator', icon: Calculator },
      { to: '/learning', key: 'nav.learning', icon: BookOpen },
    ],
  },
  {
    label: 'More',
    labelMr: 'आणखी',
    items: [
      { to: '/notifications', key: 'notif.title', icon: Bell },
      { to: '/about', key: 'nav.about', icon: User },
      { to: '/contact', key: 'nav.contact', icon: FolderOpen },
    ],
  },
];

const STORAGE_KEY = 'shetmitra-sidebar';

export function Sidebar() {
  const { t, isMr } = useLanguage();
  const { unreadCount } = useApp();
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem(STORAGE_KEY) === '1'
  );

  function toggle() {
    setCollapsed((c) => {
      localStorage.setItem(STORAGE_KEY, c ? '0' : '1');
      return !c;
    });
  }

  return (
    <aside
      className={`sidebar-nav ${collapsed ? 'w-[4.25rem] px-2' : 'w-60 p-3'}`}
      aria-label="Sidebar navigation"
    >
      {GROUPS.map((g) => (
        <div key={g.label} className={collapsed ? 'mt-3' : ''}>
          {!collapsed && <p className="nav-group-label">{isMr ? g.labelMr : g.label}</p>}
          {collapsed && <div className="mx-2 my-2 border-t border-primary/10" />}
          <nav className="space-y-1">
            {g.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={collapsed ? t(item.key) : undefined}
                className={({ isActive }) =>
                  `nav-link ${collapsed ? '!justify-center !px-0' : ''} ${isActive ? 'nav-link-active' : ''}`
                }
              >
                <item.icon size={17} className="shrink-0" />
                {!collapsed && <span className="flex-1 truncate">{t(item.key)}</span>}
                {item.to === '/notifications' && unreadCount > 0 && (
                  collapsed ? (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold ring-2 ring-primary" />
                  ) : (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[10px] font-bold text-primary-dark">
                      {unreadCount}
                    </span>
                  )
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}

      {!collapsed && (
        <div className="mt-auto rounded-xl bg-light p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">ShetMitra AI</p>
          <p className="mt-1 text-[11px] leading-snug text-ink-soft">
            {isMr ? 'हुशारी शेती. चांगले निर्णय.' : 'Smarter farming. Better decisions.'}
          </p>
        </div>
      )}

      <button
        onClick={toggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className={`mt-2 flex items-center justify-center rounded-xl border border-primary/10 bg-surface text-ink-soft transition hover:border-primary/40 hover:text-primary-dark ${
          collapsed ? 'mx-auto h-9 w-9' : 'w-full gap-2 px-3 py-2 text-xs font-semibold'
        }`}
      >
        {collapsed ? <PanelLeftOpen size={16} /> : <><PanelLeftClose size={15} /> {isMr ? 'लहान करा' : 'Collapse'}</>}
      </button>
    </aside>
  );
}

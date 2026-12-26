import {
  Bookmark,
  Compass,
  Download,
  LogIn,
  MapPin,
  Moon,
  Route,
  Sun,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NavTab } from '../types';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInstall: () => void;
  onOpenAuth: () => void;
  isInstalled: boolean;
  savedCount: number;
  itineraryCount: number;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'guide', label: 'Guide', icon: Route },
  { id: 'map', label: 'Map', icon: MapPin },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Navbar({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  onOpenInstall,
  onOpenAuth,
  isInstalled,
  savedCount,
  itineraryCount,
}: NavbarProps) {
  const { user } = useAuth();

  return (
    <>
      {/* Sleek Glassmorphic Desktop / Top Header */}
      <header className="sticky top-0 z-40 safe-top">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-2">
          <div className="glass-panel flex h-16 items-center justify-between gap-2 rounded-2xl px-3.5 sm:px-5 lg:px-6">
            <button
              onClick={() => onSelectTab('explore')}
              className="flex items-center gap-2.5 sm:gap-3 text-left group shrink-0 min-w-0"
              aria-label="Go to Discover Dharmapuri explore home"
            >
              <img
                src="/icons/icon-192.png"
                alt="Dharmapuri emblem"
                className="h-9 w-9 shrink-0 rounded-xl shadow-md transition-transform group-hover:scale-105"
              />
              <div className="min-w-0">
                <p className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight whitespace-nowrap truncate">
                  Discover Dharmapuri
                </p>
                <p className="text-[11px] font-tamil text-saffron-600 dark:text-saffron-300/90 leading-tight whitespace-nowrap truncate">
                  தர்மபுரி • 3D Tourist Guide
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 shrink-0" aria-label="Primary navigation">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                const badge =
                  id === 'saved' ? savedCount : id === 'guide' ? itineraryCount : 0;
                return (
                  <button
                    key={id}
                    onClick={() => onSelectTab(id)}
                    className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                      active
                        ? 'bg-gradient-to-r from-saffron-500/20 to-kaveri-500/20 text-saffron-700 dark:text-saffron-300 border border-saffron-500/30 shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                    {badge > 0 && (
                      <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron-500 px-1 text-[10px] font-bold text-slate-950">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {!isInstalled && (
                <button
                  onClick={onOpenInstall}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-500 px-3 py-2 text-xs font-bold text-slate-950 shadow-md shadow-saffron-500/20 transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Install App</span>
                </button>
              )}

              {user ? (
                <button
                  onClick={() => onSelectTab('profile')}
                  className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  aria-label="Open profile"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-saffron-500 to-kaveri-500 text-[11px] font-bold text-slate-950 uppercase">
                    {user.name.slice(0, 1)}
                  </span>
                  <span className="max-w-[90px] truncate hidden xl:inline">
                    {user.isGuest ? 'Guest' : user.name.split(' ')[0]}
                  </span>
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-kaveri-500/35 bg-kaveri-500/10 px-3 py-2 text-xs font-bold text-kaveri-700 dark:text-kaveri-300 hover:bg-kaveri-500/20 transition-colors"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              <button
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-saffron-300 transition-colors hover:bg-slate-100 dark:hover:bg-white/10"
              >
                {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Mobile & Tablet Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-2.5 pb-2 safe-bottom pointer-events-none"
      >
        <div className="glass-panel pointer-events-auto mx-auto flex max-w-lg items-center justify-around rounded-2xl px-1.5 py-1.5 shadow-2xl">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            const badge =
              id === 'saved' ? savedCount : id === 'guide' ? itineraryCount : 0;
            return (
              <button
                key={id}
                onClick={() => onSelectTab(id)}
                className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 px-1 text-[11px] font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-b from-saffron-500/25 to-kaveri-500/15 text-saffron-700 dark:text-saffron-300'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'scale-105' : ''}`} />
                <span>{label}</span>
                {badge > 0 && (
                  <span className="absolute right-2.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron-500 px-1 text-[9px] font-bold text-slate-950">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

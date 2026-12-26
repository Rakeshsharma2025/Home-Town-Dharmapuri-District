import {
  Bookmark,
  CheckCircle2,
  Download,
  Heart,
  LogIn,
  LogOut,
  MapPin,
  Moon,
  NotebookPen,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  WifiOff,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/dharmapuri';
import { Place } from '../types';
import { SmartImage } from './SmartImage';

interface ProfileSectionProps {
  onSelectPlace: (place: Place) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInstall: () => void;
  onOpenAuth: (mode?: 'login' | 'signup') => void;
  onLogoutComplete: () => void;
  isInstalled: boolean;
}

export function ProfileSection({
  onSelectPlace,
  isDark,
  onToggleTheme,
  onOpenInstall,
  onOpenAuth,
  onLogoutComplete,
  isInstalled,
}: ProfileSectionProps) {
  const {
    user,
    tripData,
    logout,
    toggleFavorite,
    toggleVisited,
    isVisited,
    setGeneralNote,
  } = useAuth();

  const savedPlaces = PLACES.filter((p) => tripData.favorites.includes(p.id));
  const visitedCount = tripData.visited.length;

  const handleLogout = () => {
    logout();
    onLogoutComplete();
  };

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Account Header Card */}
        {!user ? (
          <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500/25 to-kaveri-500/25 text-saffron-500">
                <User className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Sign In to Personalize
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Track your visited Dharmapuri checklist, save favorite spots, and keep personal
                  trip notes.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => onOpenAuth('login')}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-saffron-500/20"
              >
                <LogIn className="h-4 w-4" />
                <span>Log In</span>
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-2xl border border-kaveri-500/35 bg-kaveri-500/10 px-5 py-3 text-sm font-bold text-kaveri-700 dark:text-kaveri-300"
              >
                <span>Create Account</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-500 to-kaveri-500 font-display text-2xl font-bold text-slate-950 shadow-lg uppercase">
                  {user.name.slice(0, 1)}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {user.name}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        user.isGuest
                          ? 'bg-kaveri-500/15 border-kaveri-500/30 text-kaveri-700 dark:text-kaveri-300'
                          : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {user.isGuest ? 'Guest Mode' : 'Verified Member'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {user.isGuest ? 'Exploring without an account' : user.email}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {user.isGuest && (
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950"
                  >
                    <span>Upgrade Account</span>
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3.5 text-center">
                <p className="font-display text-2xl font-bold text-saffron-600 dark:text-saffron-400">
                  {savedPlaces.length}
                </p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Favorites
                </p>
              </div>
              <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3.5 text-center">
                <p className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {visitedCount}/{PLACES.length}
                </p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Visited
                </p>
              </div>
              <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3.5 text-center">
                <p className="font-display text-2xl font-bold text-kaveri-600 dark:text-kaveri-400">
                  {tripData.itinerary.length}
                </p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Trip Stops
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Visited Checklist + General Trip Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Visited Checklist */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>Visited Checklist</span>
              </h3>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {Math.round((visitedCount / PLACES.length) * 100)}% Done
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-saffron-400 via-kaveri-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${(visitedCount / PLACES.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {PLACES.map((place) => {
                const done = isVisited(place.id);
                return (
                  <button
                    key={place.id}
                    onClick={() => toggleVisited(place.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                      done
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-slate-100/70 dark:bg-white/5 border-transparent hover:border-slate-300 dark:hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <CheckCircle2
                        className={`h-4.5 w-4.5 shrink-0 ${
                          done ? 'text-emerald-500' : 'text-slate-400'
                        }`}
                      />
                      <span
                        className={`truncate text-sm font-semibold ${
                          done
                            ? 'text-emerald-800 dark:text-emerald-200 line-through decoration-emerald-500/60'
                            : 'text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {place.name}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                      {place.visitDuration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Personal Trip Notes */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              <NotebookPen className="h-5 w-5 text-saffron-500" />
              <span>Trip Notes</span>
            </h3>
            <textarea
              value={tripData.generalNote}
              onChange={(e) => setGeneralNote(e.target.value)}
              rows={5}
              placeholder="Write your packing list, hotel details, favorite food spots, or family travel reminders for Dharmapuri..."
              className="w-full resize-none rounded-2xl border border-slate-300/70 dark:border-white/10 bg-white/80 dark:bg-twilight-900/60 p-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20"
            />
            {Object.entries(tripData.notes).some(([, v]) => v.trim().length > 0) && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Saved Landmark Notes
                </p>
                {Object.entries(tripData.notes)
                  .filter(([, v]) => v.trim().length > 0)
                  .map(([id, text]) => {
                    const place = PLACES.find((p) => p.id === id);
                    if (!place) return null;
                    return (
                      <div
                        key={id}
                        onClick={() => onSelectPlace(place)}
                        className="cursor-pointer rounded-xl bg-slate-100/80 dark:bg-white/5 p-2.5 text-xs"
                      >
                        <p className="font-bold text-saffron-600 dark:text-saffron-300">
                          {place.name}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                          {text}
                        </p>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>

        {/* App Install & Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/icons/icon-192.png"
                alt="Discover Dharmapuri App Icon"
                className="h-14 w-14 rounded-2xl shadow-lg"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Install Mobile App (PWA)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Android Chrome • iOS Safari • Play Store Ready
                </p>
              </div>
            </div>

            {isInstalled ? (
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-3.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                <span>App installed and ready for offline browsing!</span>
              </div>
            ) : (
              <button
                onClick={onOpenInstall}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-saffron-500/20 hover:scale-[1.01] transition-transform"
              >
                <Download className="h-4.5 w-4.5" />
                <span>Install Discover Dharmapuri</span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 rounded-xl bg-slate-100/80 dark:bg-white/5 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                <WifiOff className="h-4 w-4 text-kaveri-500 shrink-0" />
                <span>Offline cached</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-100/80 dark:bg-white/5 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                <Smartphone className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>PNG 192 &amp; 512 icons</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-5">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              App Preferences
            </h3>

            <div className="flex items-center justify-between rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron-500/15 text-saffron-600 dark:text-saffron-300">
                  {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {isDark ? 'Twilight Dark Mode' : 'Daylight Light Mode'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Saved automatically in local storage
                  </p>
                </div>
              </div>
              <button
                onClick={onToggleTheme}
                aria-label="Toggle color theme"
                className={`relative h-7 rounded-full px-1 transition-colors flex items-center ${
                  isDark ? 'bg-saffron-500 justify-end' : 'bg-slate-300 justify-start'
                }`}
                style={{ width: '52px' }}
              >
                <span className="h-5 w-5 rounded-full bg-white shadow-md" />
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
              <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
              <span>
                Auth &amp; trip data are cleanly isolated inside{' '}
                <code className="rounded bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-[11px]">
                  AuthContext.tsx
                </code>{' '}
                — ready for Firebase Auth drop-in anytime.
              </span>
            </div>
          </div>
        </div>

        {/* Saved Favorites Mini Preview */}
        {savedPlaces.length > 0 && (
          <div className="glass-panel rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white mb-4">
              <Bookmark className="h-5 w-5 text-saffron-500" />
              <span>Quick Access Favorites</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {savedPlaces.map((place) => (
                <div
                  key={place.id}
                  onClick={() => onSelectPlace(place)}
                  className="cursor-pointer flex items-center gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3 hover:border-saffron-500/40 transition-colors"
                >
                  <SmartImage
                    src={place.images[0]}
                    fallback={place.fallbackImage}
                    alt={place.name}
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-bold text-slate-900 dark:text-white">
                      {place.name}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3 w-3" />
                      {place.distanceKm}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(place.id);
                    }}
                    aria-label="Remove saved place"
                    className="rounded-lg p-2 text-saffron-500 hover:bg-saffron-500/15"
                  >
                    <Bookmark className="h-4 w-4 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Attribution */}
        <div className="glass-card rounded-3xl p-5 text-center space-y-1.5">
          <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Discover Dharmapuri — Land of Heritage, Nature &amp; Culture
          </p>
          <p className="font-tamil text-xs text-saffron-600 dark:text-saffron-400">
            யாதும் ஊரே யாவரும் கேளிர் • தகடூர் பெருமை
          </p>
          <p className="mx-auto max-w-2xl text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5 flex-wrap pt-1">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>
              for Dharmapuri, Tamil Nadu • Wikimedia Commons photos • OpenStreetMap tiles
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

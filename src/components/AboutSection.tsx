import {
  Bookmark,
  CheckCircle2,
  Download,
  Heart,
  MapPin,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  WifiOff,
} from 'lucide-react';
import { PLACES } from '../data/dharmapuri';
import { Place } from '../types';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  favorites: string[];
  onSelectPlace: (place: Place) => void;
  onToggleFavorite: (id: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenInstall: () => void;
  isInstalled: boolean;
}

export function AboutSection({
  favorites,
  onSelectPlace,
  onToggleFavorite,
  isDark,
  onToggleTheme,
  onOpenInstall,
  isInstalled,
}: AboutSectionProps) {
  const savedPlaces = PLACES.filter((p) => favorites.includes(p.id));

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600 dark:text-saffron-400">
            Settings, Bookmarks &amp; About
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Your Dharmapuri Travel Companion
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Customize your theme, manage bookmarked spots saved locally on your device, and install
            the app for fast offline access.
          </p>
        </div>

        {/* App Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Install Mobile App Card */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src="/icons/icon-192.svg"
                alt="Discover Dharmapuri App Icon"
                className="h-14 w-14 rounded-2xl shadow-lg"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Install Mobile App (PWA)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Android Chrome • iOS Safari • Desktop Edge/Chrome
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
                <span>Full-screen standalone</span>
              </div>
            </div>
          </div>

          {/* Preferences Card */}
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
                className={`relative h-7 w-13 rounded-full px-1 transition-colors flex items-center ${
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
                Your saved bookmarks and preferences stay 100% private on your phone via{' '}
                <code className="rounded bg-black/10 dark:bg-white/10 px-1.5 py-0.5 text-[11px]">
                  localStorage
                </code>
                .
              </span>
            </div>
          </div>
        </div>

        {/* Saved Favorites */}
        <div className="glass-panel rounded-3xl p-6 sm:p-7">
          <div className="flex items-center justify-between mb-5">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
              <Bookmark className="h-5 w-5 text-saffron-500" />
              <span>Saved Places ({savedPlaces.length})</span>
            </h3>
          </div>

          {savedPlaces.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-8 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No favorites yet! Tap the bookmark icon on Hogenakkal Falls, Vathalmalai, or any
                temple card to build your personal Dharmapuri itinerary.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedPlaces.map((place) => (
                <div
                  key={place.id}
                  onClick={() => onSelectPlace(place)}
                  className="group cursor-pointer flex items-center gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3 hover:border-saffron-500/40 transition-colors"
                >
                  <SmartImage
                    src={place.images[0]}
                    fallback={place.fallbackImage}
                    alt={place.name}
                    className="h-16 w-16 rounded-xl object-cover shrink-0"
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
                      onToggleFavorite(place.id);
                    }}
                    aria-label="Remove saved place"
                    className="rounded-lg p-2 text-saffron-500 hover:bg-saffron-500/15"
                  >
                    <Bookmark className="h-4 w-4 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* About Dharmapuri Footer Card */}
        <div className="glass-card rounded-3xl p-6 text-center space-y-2">
          <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Discover Dharmapuri — Land of Heritage, Nature &amp; Culture
          </p>
          <p className="font-tamil text-xs text-saffron-600 dark:text-saffron-400">
            யாதும் ஊரே யாவரும் கேளிர் • தகடூர் பெருமை
          </p>
          <p className="mx-auto max-w-2xl text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5 flex-wrap pt-1">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>
              for Dharmapuri, Tamil Nadu. Landmark photography sourced via Wikimedia Commons with
              built-in offline SVG fallbacks. Map tiles by OpenStreetMap contributors.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

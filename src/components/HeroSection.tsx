import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Download,
  Headphones,
  MapPin,
  Route,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { HERO_STATS } from '../data/dharmapuri';
import { HeroScene3D } from './HeroScene3D';

interface HeroSectionProps {
  isDark: boolean;
  onExplorePlaces: () => void;
  onOpenGuide: () => void;
  onOpenInstall: () => void;
  onOpenMap: () => void;
  isInstalled: boolean;
}

export function HeroSection({
  isDark,
  onExplorePlaces,
  onOpenGuide,
  onOpenInstall,
  onOpenMap,
  isInstalled,
}: HeroSectionProps) {
  const { user } = useAuth();

  return (
    <section className="relative pt-5 sm:pt-8 pb-10 lg:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-saffron-500/30 bg-saffron-500/10 px-4 py-1.5 text-xs font-semibold text-saffron-700 dark:text-saffron-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {user
                  ? `Welcome, ${user.isGuest ? 'Guest Explorer' : user.name.split(' ')[0]}`
                  : '3D Interactive Tourist Guide'}
              </span>
              <span className="opacity-50">•</span>
              <span className="font-tamil">தகடூர் — தர்மபுரி</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Dharmapuri —{' '}
              <span className={isDark ? 'text-gradient-heritage' : 'text-gradient-heritage-light'}>
                Where Nature Meets Ancient Heritage
              </span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Your pocket 3D tour guide from the thunderous cascades of{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Hogenakkal Falls
              </strong>{' '}
              and misty ridges of{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">Vathalmalai</strong>{' '}
              to the Sangam forts of{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                King Adhiyaman
              </strong>{' '}
              — complete with built-in audio narration and day-trip planning.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                onClick={onExplorePlaces}
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-saffron-500 via-amber-400 to-saffron-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-glow transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <Compass className="h-4.5 w-4.5" />
                <span>Start Exploring</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenGuide}
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-700 dark:text-emerald-300 backdrop-blur-md transition-all hover:bg-emerald-500/20"
              >
                <Route className="h-4.5 w-4.5" />
                <span>Plan My Trip</span>
              </button>

              {!isInstalled ? (
                <button
                  onClick={onOpenInstall}
                  className="inline-flex items-center gap-2 rounded-2xl border border-kaveri-500/35 bg-kaveri-500/10 px-5 py-3.5 text-sm font-bold text-kaveri-700 dark:text-kaveri-300 backdrop-blur-md transition-all hover:bg-kaveri-500/20"
                >
                  <Download className="h-4.5 w-4.5" />
                  <span>Install App</span>
                </button>
              ) : (
                <button
                  onClick={onOpenMap}
                  className="inline-flex items-center gap-2 rounded-2xl border border-kaveri-500/35 bg-kaveri-500/10 px-5 py-3.5 text-sm font-bold text-kaveri-700 dark:text-kaveri-300 backdrop-blur-md transition-all hover:bg-kaveri-500/20"
                >
                  <MapPin className="h-4.5 w-4.5" />
                  <span>Live Map</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right 3D Interactive Emblem + Floating Compass Landmark Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-5 relative h-80 sm:h-96 lg:h-[440px] w-full"
          >
            <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-saffron-500/15 via-kaveri-500/20 to-emerald-500/15 blur-3xl" />

            {/* Floating Compass HUD Badge (top-left) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card pointer-events-none absolute left-2 top-3 sm:left-4 sm:top-6 z-20 flex items-center gap-2.5 rounded-2xl px-3 py-2 shadow-xl"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-500 to-amber-500 text-slate-950">
                <Compass className="h-4.5 w-4.5 animate-[spin_12s_linear_infinite]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-300">
                  Tagadur Beacon
                </p>
                <p className="text-[11px] font-semibold text-slate-900 dark:text-white leading-tight">
                  12.1211° N, 78.1582° E
                </p>
              </div>
            </motion.div>

            {/* Floating Audio Guide Pill (top-right) */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card pointer-events-none absolute right-2 top-16 sm:right-3 sm:top-20 z-20 hidden sm:flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold text-kaveri-700 dark:text-kaveri-300 shadow-lg"
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>Voice Audio Guides Ready</span>
            </motion.div>

            <HeroScene3D isDark={isDark} />

            {/* Bottom interactive hint badge */}
            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-slate-300/60 dark:border-white/10 bg-white/75 dark:bg-twilight-900/75 px-3.5 py-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 backdrop-blur-md whitespace-nowrap">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Touch or drag to orbit 3D terrain • 60fps</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Stat Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 sm:mt-11 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`glass-card rounded-2xl p-4 text-left transition-transform hover:-translate-y-1 ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

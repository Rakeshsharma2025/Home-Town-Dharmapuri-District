import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Plus,
  Star,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PLACES } from '../data/dharmapuri';
import { Place, PlaceCategory } from '../types';
import { SmartImage } from './SmartImage';
import { TiltCard } from './TiltCard';

interface PlacesSectionProps {
  onSelectPlace: (place: Place) => void;
  audioSupported: boolean;
  isSpeaking: (id: string) => boolean;
  onToggleAudio: (place: Place) => void;
  compactHeader?: boolean;
  onlySavedMode?: boolean;
}

const FILTERS: { id: PlaceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'nature', label: 'Waterfalls & Nature' },
  { id: 'heritage', label: 'Temples & Heritage' },
  { id: 'hills', label: 'Hills & Viewpoints' },
];

function crowdBadgeClass(level: Place['crowdLevel']) {
  if (level === 'High') {
    return 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300';
  }
  if (level === 'Moderate') {
    return 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300';
  }
  return 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300';
}

export function PlacesSection({
  onSelectPlace,
  audioSupported,
  isSpeaking,
  onToggleAudio,
  compactHeader = false,
  onlySavedMode = false,
}: PlacesSectionProps) {
  const {
    isFavorite,
    toggleFavorite,
    isVisited,
    toggleVisited,
    isInItinerary,
    addToItinerary,
    removeFromItinerary,
  } = useAuth();

  const [category, setCategory] = useState<PlaceCategory>('all');
  const [onlySaved, setOnlySaved] = useState(onlySavedMode);

  const filtered = useMemo(() => {
    return PLACES.filter((place) => {
      const catMatch = category === 'all' || place.category === category;
      const favMatch = !(onlySaved || onlySavedMode) || isFavorite(place.id);
      return catMatch && favMatch;
    });
  }, [category, onlySaved, onlySavedMode, isFavorite]);

  return (
    <section id="places" className={compactHeader ? 'py-6 sm:py-10' : 'py-10 sm:py-14'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600 dark:text-saffron-400">
              {onlySavedMode ? 'Your Personal Collection' : 'Guided 3D Tour Cards'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {onlySavedMode ? 'Saved Favorites' : 'Explore Dharmapuri’s Icons'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Tap the speaker icon to hear live audio-guide narration, check visit times &amp; crowd
              levels, add stops to your day trip, or launch Google Maps directly.
            </p>
          </div>
          {!onlySavedMode && (
            <button
              onClick={() => setOnlySaved((v) => !v)}
              className={`self-start md:self-auto inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                onlySaved
                  ? 'bg-saffron-500 text-slate-950 border-saffron-400 shadow-md shadow-saffron-500/20'
                  : 'glass-card text-slate-700 dark:text-slate-200 hover:border-saffron-500/40'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={onlySaved ? 'currentColor' : 'none'} />
              <span>{onlySaved ? 'Showing Saved' : 'Filter Saved'}</span>
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          {FILTERS.map((f) => {
            const active = category === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setCategory(f.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? 'bg-gradient-to-r from-saffron-500 to-amber-500 text-slate-950 border-saffron-400 shadow-md shadow-saffron-500/20'
                    : 'bg-white/70 dark:bg-twilight-800/60 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:border-saffron-400/50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card rounded-3xl p-10 text-center">
            <Bookmark className="mx-auto h-10 w-10 text-slate-400 mb-3" />
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {onlySavedMode
                ? 'No saved favorites yet'
                : 'No saved places in this filter yet'}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Tap the bookmark icon on any destination card to save it for your Dharmapuri trip.
            </p>
            {!onlySavedMode && (
              <button
                onClick={() => {
                  setOnlySaved(false);
                  setCategory('all');
                }}
                className="mt-4 rounded-xl bg-saffron-500 px-4 py-2 text-xs font-bold text-slate-950"
              >
                Show All Destinations
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((place, index) => {
              const saved = isFavorite(place.id);
              const visited = isVisited(place.id);
              const inTrip = isInItinerary(place.id);
              const speaking = isSpeaking(place.id);
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.coordinates[0]},${place.coordinates[1]}`;

              return (
                <motion.div
                  key={place.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
                >
                  <TiltCard
                    onClick={() => onSelectPlace(place)}
                    className={`glass-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl transition-shadow hover:shadow-glow-blue ${
                      speaking ? 'ring-2 ring-kaveri-400' : ''
                    }`}
                  >
                    {/* Card Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-twilight-900">
                      <SmartImage
                        src={place.images[0]}
                        fallback={place.fallbackImage}
                        alt={place.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/20 to-transparent" />

                      {/* Category pill */}
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                          place.accentColor === 'kaveri'
                            ? 'bg-kaveri-500/25 border-kaveri-300/40 text-kaveri-100'
                            : place.accentColor === 'emerald'
                              ? 'bg-emerald-500/25 border-emerald-300/40 text-emerald-100'
                              : 'bg-saffron-500/25 border-saffron-300/40 text-saffron-100'
                        }`}
                      >
                        {place.categoryLabel}
                      </span>

                      {/* Save + Audio buttons */}
                      <div className="absolute right-3 top-3 flex items-center gap-1.5">
                        {audioSupported && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleAudio(place);
                            }}
                            aria-label={speaking ? 'Stop audio guide' : 'Play audio guide'}
                            title={speaking ? 'Stop narration' : 'Listen to audio guide'}
                            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md border transition-transform active:scale-90 ${
                              speaking
                                ? 'bg-kaveri-400 text-slate-950 border-kaveri-200 animate-pulse'
                                : 'bg-slate-950/55 text-white border-white/20 hover:bg-slate-950/80'
                            }`}
                          >
                            {speaking ? (
                              <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(place.id);
                          }}
                          aria-label={saved ? 'Remove bookmark' : 'Bookmark place'}
                          className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md border transition-transform active:scale-90 ${
                            saved
                              ? 'bg-saffron-500 text-slate-950 border-saffron-300'
                              : 'bg-slate-950/55 text-white border-white/20 hover:bg-slate-950/80'
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      {/* Bottom distance & rating */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-0.5 backdrop-blur-md">
                          <MapPin className="h-3 w-3 text-kaveri-300" />
                          {place.distanceKm
                            .replace(' from Dharmapuri town', '')
                            .replace(' from Dharmapuri', '')}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 font-semibold text-amber-300 backdrop-blur-md">
                          <Star className="h-3 w-3 fill-amber-300" />
                          {place.rating}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-saffron-600 dark:group-hover:text-saffron-300 transition-colors">
                            {place.name}
                          </h3>
                          <p className="font-tamil text-[11px] text-saffron-600 dark:text-saffron-400/90 mt-0.5">
                            {place.tamilName}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleVisited(place.id);
                          }}
                          title={visited ? 'Visited' : 'Mark visited'}
                          aria-label={visited ? 'Unmark visited' : 'Mark visited'}
                          className={`shrink-0 rounded-full p-1 transition-colors ${
                            visited
                              ? 'text-emerald-500'
                              : 'text-slate-400 hover:text-emerald-500'
                          }`}
                        >
                          <CheckCircle2 className="h-4.5 w-4.5" fill={visited ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      {/* Guided Tour Metadata Badges */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/70 dark:bg-white/5 border border-slate-300/60 dark:border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                          <Clock className="h-3 w-3 text-kaveri-500" />
                          {place.visitDuration}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${crowdBadgeClass(
                            place.crowdLevel,
                          )}`}
                        >
                          <Users className="h-3 w-3" />
                          {place.crowdLevel} crowd
                        </span>
                      </div>

                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 flex-1">
                        {place.shortDescription}
                      </p>

                      {/* Action Row */}
                      <div className="mt-3.5 flex items-center gap-1.5 pt-3 border-t border-slate-200/70 dark:border-white/10">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (inTrip) {
                              removeFromItinerary(place.id);
                            } else {
                              addToItinerary(place.id);
                            }
                          }}
                          className={`inline-flex flex-1 items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-[11px] font-bold border transition-all ${
                            inTrip
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35'
                              : 'bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200/70 dark:border-white/10 hover:border-saffron-400/50'
                          }`}
                        >
                          {inTrip ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>In Trip</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add Trip</span>
                            </>
                          )}
                        </button>

                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          title="Directions on Google Maps"
                          aria-label={`Directions to ${place.name}`}
                          className="inline-flex items-center justify-center gap-1 rounded-xl bg-kaveri-500/15 border border-kaveri-500/30 px-2.5 py-2 text-[11px] font-bold text-kaveri-700 dark:text-kaveri-300 hover:bg-kaveri-500/25 transition-colors"
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          <span>Map</span>
                        </a>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPlace(place);
                          }}
                          aria-label={`Open ${place.name} guide`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-saffron-500/15 text-saffron-600 dark:text-saffron-300 hover:bg-saffron-500 hover:text-slate-950 transition-colors"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Lightbulb,
  MapPin,
  NotebookPen,
  Plus,
  Sparkles,
  Star,
  Ticket,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Place } from '../types';
import { SmartImage } from './SmartImage';

interface PlaceDetailModalProps {
  place: Place | null;
  onClose: () => void;
  audioSupported: boolean;
  isSpeaking: boolean;
  onToggleAudio: (place: Place) => void;
}

export function PlaceDetailModal({
  place,
  onClose,
  audioSupported,
  isSpeaking,
  onToggleAudio,
}: PlaceDetailModalProps) {
  const {
    isFavorite,
    toggleFavorite,
    isVisited,
    toggleVisited,
    isInItinerary,
    addToItinerary,
    removeFromItinerary,
    tripData,
    setPlaceNote,
  } = useAuth();

  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [place?.id]);

  useEffect(() => {
    if (!place) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [place, onClose]);

  const saved = place ? isFavorite(place.id) : false;
  const visited = place ? isVisited(place.id) : false;
  const inTrip = place ? isInItinerary(place.id) : false;
  const note = place ? tripData.notes[place.id] || '' : '';

  const mapsUrl = place
    ? `https://www.google.com/maps/search/?api=1&query=${place.coordinates[0]},${place.coordinates[1]}`
    : '#';

  return (
    <AnimatePresence>
      {place && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-md p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative flex h-[92dvh] sm:h-auto sm:max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="place-modal-title"
          >
            {/* Mobile grab bar */}
            <div className="sm:hidden absolute top-2 left-1/2 -translate-x-1/2 z-30 h-1.5 w-12 rounded-full bg-white/50" />

            {/* Top Action Buttons */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              {audioSupported && (
                <button
                  onClick={() => onToggleAudio(place)}
                  aria-label={isSpeaking ? 'Stop audio guide' : 'Play audio guide'}
                  className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md border transition-transform active:scale-95 ${
                    isSpeaking
                      ? 'bg-kaveri-400 text-slate-950 border-kaveri-200 animate-pulse'
                      : 'bg-slate-950/55 text-white border-white/20 hover:bg-slate-950/75'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                </button>
              )}
              <button
                onClick={() => toggleFavorite(place.id)}
                aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}
                className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md border transition-transform active:scale-95 ${
                  saved
                    ? 'bg-saffron-500 text-slate-950 border-saffron-400 shadow-lg shadow-saffron-500/30'
                    : 'bg-slate-950/55 text-white border-white/20 hover:bg-slate-950/75'
                }`}
              >
                <Bookmark className="h-4.5 w-4.5" fill={saved ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/55 text-white border border-white/20 backdrop-blur-md transition-colors hover:bg-slate-950/80"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1">
              {/* Photo Carousel */}
              <div className="relative h-64 sm:h-80 w-full bg-twilight-900 overflow-hidden">
                <SmartImage
                  src={place.images[imgIndex]}
                  fallback={place.fallbackImage}
                  alt={`${place.name} photo ${imgIndex + 1}`}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-twilight-950/95 via-twilight-950/20 to-transparent" />

                {place.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setImgIndex((i) => (i - 1 + place.images.length) % place.images.length)
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/55 text-white border border-white/15 backdrop-blur-md hover:bg-slate-950/80"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setImgIndex((i) => (i + 1) % place.images.length)}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/55 text-white border border-white/15 backdrop-blur-md hover:bg-slate-950/80"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-20 sm:bottom-24 right-4 flex gap-1.5">
                      {place.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setImgIndex(idx)}
                          aria-label={`View photo ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === imgIndex ? 'w-6 bg-saffron-400' : 'w-1.5 bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                <div className="absolute bottom-4 left-5 right-5">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="rounded-full bg-saffron-500/20 border border-saffron-400/40 px-2.5 py-0.5 text-[11px] font-semibold text-saffron-200 backdrop-blur-md">
                      {place.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                      <Star className="h-3 w-3 fill-amber-300" />
                      {place.rating}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-semibold text-kaveri-200 backdrop-blur-md">
                      <Clock className="h-3 w-3" />
                      {place.visitDuration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
                      <Users className="h-3 w-3" />
                      {place.crowdLevel} Crowd
                    </span>
                  </div>
                  <h2
                    id="place-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight"
                  >
                    {place.name}
                  </h2>
                  <p className="font-tamil text-xs sm:text-sm text-saffron-200/90 mt-0.5">
                    {place.tamilName} — {place.subtitle}
                  </p>
                </div>
              </div>

              {/* Body Details */}
              <div className="p-5 sm:p-7 space-y-6">
                {/* Audio Guide Banner */}
                {audioSupported && (
                  <button
                    onClick={() => onToggleAudio(place)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                      isSpeaking
                        ? 'bg-kaveri-500/20 border-kaveri-400/50 text-kaveri-900 dark:text-kaveri-100'
                        : 'bg-gradient-to-r from-kaveri-500/10 to-emerald-500/10 border-kaveri-500/25 text-slate-900 dark:text-white hover:border-kaveri-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isSpeaking
                            ? 'bg-kaveri-400 text-slate-950 animate-pulse'
                            : 'bg-kaveri-500/20 text-kaveri-600 dark:text-kaveri-300'
                        }`}
                      >
                        {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold">
                          {isSpeaking ? 'Stop Audio Tour Narration' : 'Listen to Guided Audio Tour'}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {isSpeaking
                            ? 'Playing spoken guide via your device voice...'
                            : 'Hear history, tips & visit highlights hands-free'}
                        </p>
                      </div>
                    </div>
                  </button>
                )}

                {/* Quick Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 p-3.5 border border-slate-200/70 dark:border-white/10">
                    <MapPin className="h-4.5 w-4.5 text-kaveri-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                        Distance &amp; Drive
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {place.distanceKm} (~{place.driveMinutesFromTown} min)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 p-3.5 border border-slate-200/70 dark:border-white/10">
                    <Calendar className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                        Best Time
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {place.bestTime}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 p-3.5 border border-slate-200/70 dark:border-white/10">
                    <Clock className="h-4.5 w-4.5 text-saffron-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                        Visiting Hours
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {place.timing}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 p-3.5 border border-slate-200/70 dark:border-white/10">
                    <Ticket className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                        Entry &amp; Notes
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {place.entryFee}
                      </p>
                    </div>
                  </div>
                </div>

                {/* About & History */}
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    About this Destination
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {place.description}
                  </p>
                  <div className="rounded-2xl bg-saffron-500/10 border border-saffron-500/25 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-300 mb-1">
                      Historical &amp; Cultural Significance
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {place.historicalSignificance}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white mb-2.5">
                    <Sparkles className="h-4.5 w-4.5 text-kaveri-400" />
                    <span>Key Highlights</span>
                  </h3>
                  <ul className="space-y-2">
                    {place.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-gradient-to-r from-saffron-400 to-kaveri-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Activities */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Activities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {place.activities.map((activity) => (
                      <span
                        key={activity}
                        className="rounded-full bg-emerald-500/12 border border-emerald-500/25 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Travel Tips */}
                <div className="rounded-2xl bg-kaveri-500/10 border border-kaveri-500/25 p-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-kaveri-700 dark:text-kaveri-300 mb-2">
                    <Lightbulb className="h-4 w-4" />
                    <span>Local Travel Tips</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                    {place.travelTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-kaveri-500 font-bold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Personal Trip Note */}
                <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-4 space-y-2">
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <NotebookPen className="h-4 w-4 text-saffron-500" />
                    <span>Personal Trip Note (Saved to Profile)</span>
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setPlaceNote(place.id, e.target.value)}
                    rows={2}
                    placeholder="e.g. Reach by 7 AM, try coracle ride & river fish fry..."
                    className="w-full resize-none rounded-xl border border-slate-300/70 dark:border-white/10 bg-white/80 dark:bg-twilight-900/60 p-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-saffron-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="border-t border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-twilight-900/90 backdrop-blur-xl px-4 sm:px-5 py-3.5 safe-bottom flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => toggleVisited(place.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold border transition-colors ${
                  visited
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span className="hidden sm:inline">{visited ? 'Visited' : 'Mark Visited'}</span>
              </button>

              <button
                onClick={() => (inTrip ? removeFromItinerary(place.id) : addToItinerary(place.id))}
                className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-xs sm:text-sm font-semibold border transition-colors ${
                  inTrip
                    ? 'bg-saffron-500/15 text-saffron-700 dark:text-saffron-300 border-saffron-500/40'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/10'
                }`}
              >
                {inTrip ? <CheckCircle2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                <span className="hidden sm:inline">{inTrip ? 'In Trip' : 'Add to Trip'}</span>
              </button>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-kaveri-500 to-emerald-500 px-4 py-3 text-xs sm:text-sm font-bold text-slate-950 shadow-lg shadow-kaveri-500/20 transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Directions</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

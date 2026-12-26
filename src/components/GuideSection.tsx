import {
  ArrowDown,
  ArrowUp,
  Car,
  Clock,
  ExternalLink,
  LogIn,
  Navigation,
  Plus,
  Route,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ITINERARY_PRESETS, PLACES } from '../data/dharmapuri';
import { Place } from '../types';
import { CultureSection } from './CultureSection';
import { SmartImage } from './SmartImage';

interface GuideSectionProps {
  onSelectPlace: (place: Place) => void;
  onOpenAuth: () => void;
  audioSupported: boolean;
  isSpeaking: (id: string) => boolean;
  onToggleAudio: (place: Place) => void;
}

// Haversine estimate of road minutes between two Dharmapuri attractions
function estimateDriveMinutes(a: Place, b: Place): number {
  const R = 6371;
  const dLat = ((b.coordinates[0] - a.coordinates[0]) * Math.PI) / 180;
  const dLon = ((b.coordinates[1] - a.coordinates[1]) * Math.PI) / 180;
  const lat1 = (a.coordinates[0] * Math.PI) / 180;
  const lat2 = (b.coordinates[0] * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
  const straightKm = 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  const roadKm = straightKm * 1.32;
  return Math.max(12, Math.round((roadKm / 38) * 60));
}

function formatDuration(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

export function GuideSection({
  onSelectPlace,
  onOpenAuth,
  audioSupported,
  isSpeaking,
  onToggleAudio,
}: GuideSectionProps) {
  const {
    user,
    tripData,
    addToItinerary,
    removeFromItinerary,
    moveItineraryItem,
    loadPresetItinerary,
    clearItinerary,
  } = useAuth();

  const selectedPlaces = tripData.itinerary
    .map((id) => PLACES.find((p) => p.id === id))
    .filter((p): p is Place => Boolean(p));

  const unaddedPlaces = PLACES.filter((p) => !tripData.itinerary.includes(p.id));

  const totalVisitMinutes = selectedPlaces.reduce(
    (sum, p) => sum + Math.round(p.visitHoursNumeric * 60),
    0,
  );
  const totalDriveMinutes = selectedPlaces.reduce((sum, place, idx) => {
    if (idx === 0) return sum + place.driveMinutesFromTown;
    return sum + estimateDriveMinutes(selectedPlaces[idx - 1], place);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Day-Trip Itinerary Builder */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                <Route className="h-3.5 w-3.5" />
                <span>Day-Trip Itinerary Builder</span>
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                My Dharmapuri Trip
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                Build a custom timeline with estimated drive times between stops, audio guide
                narration, and one-tap navigation.
              </p>
            </div>

            {selectedPlaces.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="rounded-2xl bg-saffron-500/15 border border-saffron-500/30 px-3.5 py-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Stops: </span>
                  <strong className="text-saffron-700 dark:text-saffron-300">
                    {selectedPlaces.length}
                  </strong>
                </div>
                <div className="rounded-2xl bg-kaveri-500/15 border border-kaveri-500/30 px-3.5 py-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Est. Drive: </span>
                  <strong className="text-kaveri-700 dark:text-kaveri-300">
                    {formatDuration(totalDriveMinutes)}
                  </strong>
                </div>
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-2 text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Total Day: </span>
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    {formatDuration(totalVisitMinutes + totalDriveMinutes)}
                  </strong>
                </div>
                <button
                  onClick={clearItinerary}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            )}
          </div>

          {!user && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-kaveri-500/10 border border-kaveri-500/25 p-4">
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                Sign in or create a free account to tie your itinerary, visited checklist, and trip
                notes to your personal profile.
              </p>
              <button
                onClick={onOpenAuth}
                className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-kaveri-500 px-4 py-2 text-xs font-bold text-slate-950"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In / Sign Up</span>
              </button>
            </div>
          )}

          {/* Curated Day-Trip Presets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ITINERARY_PRESETS.map((preset) => (
              <div
                key={preset.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-4"
              >
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    <Sparkles className="h-4 w-4 text-saffron-500" />
                    {preset.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {preset.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => loadPresetItinerary(preset.placeIds)}
                  className="shrink-0 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:scale-[1.02] transition-transform"
                >
                  Load Plan
                </button>
              </div>
            ))}
          </div>

          {/* Timeline */}
          {selectedPlaces.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-white/15 p-8 text-center">
              <Route className="mx-auto h-10 w-10 text-slate-400 mb-2" />
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Your trip timeline is empty
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Load one of the curated plans above or pick attractions below to start building.
              </p>
            </div>
          ) : (
            <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-saffron-400 before:via-kaveri-400 before:to-emerald-400">
              {selectedPlaces.map((place, idx) => {
                const driveFromPrev =
                  idx === 0
                    ? place.driveMinutesFromTown
                    : estimateDriveMinutes(selectedPlaces[idx - 1], place);
                const speaking = isSpeaking(place.id);
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.coordinates[0]},${place.coordinates[1]}`;

                return (
                  <div key={place.id} className="relative">
                    {/* Timeline dot */}
                    <span className="absolute -left-6 sm:-left-8 top-4 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-saffron-500 text-xs font-extrabold text-slate-950 ring-4 ring-white dark:ring-twilight-900">
                      {idx + 1}
                    </span>

                    {/* Drive leg label */}
                    <p className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-kaveri-600 dark:text-kaveri-300">
                      <Car className="h-3.5 w-3.5" />
                      <span>
                        {idx === 0
                          ? `~${driveFromPrev} min drive from Dharmapuri town`
                          : `~${driveFromPrev} min drive from ${selectedPlaces[idx - 1].name}`}
                      </span>
                    </p>

                    <div className="glass-card flex flex-col sm:flex-row sm:items-center gap-3.5 rounded-2xl p-3.5">
                      <SmartImage
                        src={place.images[0]}
                        fallback={place.fallbackImage}
                        alt={place.name}
                        className="h-24 sm:h-20 sm:w-28 w-full rounded-xl object-cover shrink-0 cursor-pointer"
                      />
                      <div
                        className="min-w-0 flex-1 cursor-pointer"
                        onClick={() => onSelectPlace(place)}
                      >
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-tight">
                          {place.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-saffron-500" />
                            Spend {place.visitDuration}
                          </span>
                          <span>{place.timing.split('(')[0].trim()}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {audioSupported && (
                          <button
                            onClick={() => onToggleAudio(place)}
                            aria-label={speaking ? 'Stop narration' : 'Play narration'}
                            className={`rounded-xl p-2 border transition-colors ${
                              speaking
                                ? 'bg-kaveri-400 text-slate-950 border-kaveri-300 animate-pulse'
                                : 'bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-slate-200/70 dark:border-white/10 hover:text-kaveri-400'
                            }`}
                          >
                            {speaking ? (
                              <VolumeX className="h-4 w-4" />
                            ) : (
                              <Volume2 className="h-4 w-4" />
                            )}
                          </button>
                        )}
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Directions to ${place.name}`}
                          className="inline-flex items-center gap-1 rounded-xl bg-kaveri-500/15 border border-kaveri-500/30 p-2 text-kaveri-700 dark:text-kaveri-300 hover:bg-kaveri-500/25"
                        >
                          <Navigation className="h-4 w-4" />
                          <ExternalLink className="h-3 w-3 hidden sm:inline" />
                        </a>
                        <button
                          onClick={() => moveItineraryItem(place.id, 'up')}
                          disabled={idx === 0}
                          aria-label="Move stop earlier"
                          className="rounded-xl p-2 border border-slate-200/70 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 disabled:opacity-30"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => moveItineraryItem(place.id, 'down')}
                          disabled={idx === selectedPlaces.length - 1}
                          aria-label="Move stop later"
                          className="rounded-xl p-2 border border-slate-200/70 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 disabled:opacity-30"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => removeFromItinerary(place.id)}
                          aria-label="Remove stop"
                          className="rounded-xl p-2 border border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-300 hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick-Add Remaining Attractions */}
          {unaddedPlaces.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                Quick-Add More Stops
              </p>
              <div className="flex flex-wrap gap-2">
                {unaddedPlaces.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => addToItinerary(place.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-saffron-400/50 hover:text-saffron-600 dark:hover:text-saffron-300 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{place.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Rich Culture, Food & How to Reach Sections */}
      <CultureSection />
    </div>
  );
}

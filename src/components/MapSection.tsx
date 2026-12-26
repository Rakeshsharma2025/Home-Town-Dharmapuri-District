import { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ArrowUpRight, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { PLACES } from '../data/dharmapuri';
import { Place } from '../types';

interface MapSectionProps {
  onSelectPlace: (place: Place) => void;
  compactHeader?: boolean;
}

const DHARMAPURI_CENTER: [number, number] = [12.1211, 78.1582];

function createPinIcon(accent: Place['accentColor'], active: boolean) {
  const color =
    accent === 'kaveri' ? '#38bdf8' : accent === 'emerald' ? '#34d399' : '#fbbf24';
  const size = active ? 34 : 26;
  return L.divIcon({
    className: 'custom-map-pin',
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:9999px;
      background:${color};
      border:3px solid #0b1120;
      box-shadow:0 0 0 ${active ? '6px' : '3px'} ${color}44, 0 8px 18px rgba(0,0,0,0.45);
      display:flex;
      align-items:center;
      justify-content:center;
      transition:all 0.2s ease;
    "><div style="width:8px;height:8px;border-radius:9999px;background:#0b1120;"></div></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function FlyToPlace({ coords }: { coords: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 12, { duration: 1.1 });
    }
  }, [coords, map]);
  return null;
}

export function MapSection({ onSelectPlace, compactHeader = false }: MapSectionProps) {
  const [focusedId, setFocusedId] = useState<string>(PLACES[0].id);

  const focusedPlace = useMemo(
    () => PLACES.find((p) => p.id === focusedId) || PLACES[0],
    [focusedId],
  );

  return (
    <section id="map" className={compactHeader ? 'py-6 sm:py-10' : 'py-12 sm:py-16'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-kaveri-600 dark:text-kaveri-400">
              Interactive District Map
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Pinpoint Every Landmark
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Powered by OpenStreetMap &amp; Leaflet. Select a location to fly directly there or
              launch turn-by-turn Google Maps directions.
            </p>
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${focusedPlace.coordinates[0]},${focusedPlace.coordinates[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-kaveri-500 to-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Directions to {focusedPlace.name.split(' ')[0]}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Interactive Map */}
          <div className="lg:col-span-8 glass-card overflow-hidden rounded-3xl p-2 h-[420px] sm:h-[520px]">
            <MapContainer
              center={DHARMAPURI_CENTER}
              zoom={10}
              scrollWheelZoom={false}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <FlyToPlace coords={focusedPlace.coordinates} />
              {PLACES.map((place) => (
                <Marker
                  key={place.id}
                  position={place.coordinates}
                  icon={createPinIcon(place.accentColor, place.id === focusedId)}
                  eventHandlers={{
                    click: () => setFocusedId(place.id),
                  }}
                >
                  <Popup>
                    <div className="min-w-[200px] space-y-2 p-1">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-saffron-500">
                          {place.categoryLabel}
                        </p>
                        <h3 className="font-display text-base font-bold leading-tight">
                          {place.name}
                        </h3>
                        <p className="text-[11px] opacity-75">{place.distanceKm}</p>
                      </div>
                      <button
                        onClick={() => onSelectPlace(place)}
                        className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-kaveri-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                      >
                        <span>Open Full Guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Quick Jump List */}
          <div className="lg:col-span-4 glass-card rounded-3xl p-4 flex flex-col max-h-[520px]">
            <div className="flex items-center justify-between mb-3 px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                8 Attractions Pinned
              </p>
              <span className="flex items-center gap-2 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="h-2 w-2 rounded-full bg-kaveri-400" /> Nature
                <span className="h-2 w-2 rounded-full bg-saffron-400" /> Heritage
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> Hills
              </span>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {PLACES.map((place) => {
                const active = place.id === focusedId;
                return (
                  <button
                    key={place.id}
                    onClick={() => setFocusedId(place.id)}
                    className={`w-full text-left rounded-2xl border p-3 transition-all ${
                      active
                        ? 'bg-gradient-to-r from-kaveri-500/15 to-saffron-500/15 border-kaveri-500/40'
                        : 'bg-slate-100/70 dark:bg-white/5 border-transparent hover:border-slate-300/70 dark:hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-sm text-slate-900 dark:text-white leading-tight">
                          {place.name}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {place.distanceKm}
                        </p>
                      </div>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPlace(place);
                        }}
                        className="shrink-0 rounded-lg bg-slate-200/80 dark:bg-white/10 p-1.5 text-slate-700 dark:text-slate-200 hover:bg-saffron-500 hover:text-slate-950 transition-colors"
                        title="Open details"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

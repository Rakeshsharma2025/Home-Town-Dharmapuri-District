import { motion } from 'framer-motion';
import {
  Car,
  Citrus,
  Flame,
  Mountain,
  Plane,
  Sparkles,
  Sprout,
  TrainFront,
  Utensils,
  Wheat,
} from 'lucide-react';
import {
  CULTURE_STORIES,
  ECONOMY_STATS,
  FESTIVALS,
  FOOD_ITEMS,
  REACH_OPTIONS,
} from '../data/dharmapuri';
import { SmartImage } from './SmartImage';
import { TiltCard } from './TiltCard';

const ECON_ICONS = {
  mango: Citrus,
  tamarind: Sprout,
  millet: Wheat,
  granite: Mountain,
};

const REACH_ICONS = {
  Road: Car,
  Rail: TrainFront,
  Air: Plane,
};

export function CultureSection({ compactHeader = false }: { compactHeader?: boolean }) {
  return (
    <div className={compactHeader ? 'py-6 sm:py-10 space-y-14' : 'py-12 sm:py-16 space-y-16'}>
      {/* Heritage Stories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600 dark:text-saffron-400">
            History, Culture &amp; Local Pride
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            The Immortal Spirit of Tagadur
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
            From Sangam-era generosity to harvest-time kolams, Dharmapuri carries two millennia of
            living Tamil heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CULTURE_STORIES.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard maxTilt={6} className="glass-card flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative h-52 w-full overflow-hidden bg-twilight-900">
                  <SmartImage
                    src={story.image}
                    fallback={story.fallback}
                    alt={story.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-saffron-500/25 border border-saffron-300/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-saffron-100 backdrop-blur-md">
                    {story.tag}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-display text-xl font-bold text-white leading-tight">
                      {story.title}
                    </h3>
                    <p className="font-tamil text-[11px] text-saffron-200/90 mt-0.5">
                      {story.tamilSubtitle}
                    </p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                    {story.description}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {story.detail}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Agriculture & Economy */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                Agriculture &amp; Economy
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Land of Mangoes, Tamarind &amp; Granite
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Krishnagiri–Dharmapuri Agro Belt</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ECONOMY_STATS.map((item) => {
              const Icon = ECON_ICONS[item.icon];
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-5 transition-transform hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-saffron-500/20 text-emerald-600 dark:text-emerald-300 mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="font-tamil text-xs text-saffron-600 dark:text-saffron-400 mb-2">
                    {item.tamil}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Festivals & Folk Arts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <Flame className="h-5 w-5 text-saffron-500" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Festivals &amp; Living Traditions
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FESTIVALS.map((fest) => (
            <div key={fest.name} className="glass-card rounded-2xl p-5 flex flex-col">
              <span className="self-start rounded-full bg-saffron-500/15 border border-saffron-500/30 px-2.5 py-0.5 text-[11px] font-bold text-saffron-700 dark:text-saffron-300">
                {fest.month}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {fest.name}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {fest.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Food & Culinary Guide */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-kaveri-600 dark:text-kaveri-400">
            <Utensils className="h-3.5 w-3.5" />
            <span>Taste of Dharmapuri</span>
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Must-Try Local Food &amp; Flavors
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FOOD_ITEMS.map((food) => (
            <TiltCard key={food.id} maxTilt={5} className="glass-card flex flex-col overflow-hidden rounded-3xl">
              <div className="relative h-44 overflow-hidden bg-twilight-900">
                <SmartImage
                  src={food.image}
                  fallback={food.fallback}
                  alt={food.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/60 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                  {food.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {food.name}
                </h3>
                <p className="text-[11px] font-semibold text-kaveri-600 dark:text-kaveri-300 mt-0.5">
                  {food.spot}
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {food.description}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* How to Reach */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600 dark:text-saffron-400">
            Travel Guide
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            How to Reach Dharmapuri
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {REACH_OPTIONS.map((opt) => {
            const Icon = REACH_ICONS[opt.mode];
            return (
              <div key={opt.mode} className="glass-card rounded-3xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-kaveri-500/20 to-emerald-500/20 text-kaveri-600 dark:text-kaveri-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-saffron-500/15 border border-saffron-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-saffron-700 dark:text-saffron-300">
                    {opt.badge}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {opt.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opt.subtitle}</p>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {opt.details.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-kaveri-400 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

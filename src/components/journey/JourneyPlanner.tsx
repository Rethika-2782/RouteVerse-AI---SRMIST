import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Clock, Search, Loader2, BarChart3 } from 'lucide-react';
import { SectionHeader, GlassPanel } from '../common/Common';
import RouteCard from './RouteCard';
import RouteComparison from './RouteComparison';
import { mockRoutes } from '../../utils/mockData';
import type { RouteOption } from '../../utils/types';

export default function JourneyPlanner() {
  const [source, setSource] = useState('Anna Nagar, Chennai');
  const [destination, setDestination] = useState('Chennai Central');
  const [time, setTime] = useState('Now');
  const [searching, setSearching] = useState(false);
  const [routes, setRoutes] = useState<RouteOption[] | null>(null);
  const [selectedId, setSelectedId] = useState<string>('route-a');

  const handleSearch = () => {
    setSearching(true);
    setRoutes(null);
    setTimeout(() => {
      setRoutes(mockRoutes);
      setSelectedId(mockRoutes[0].id);
      setSearching(false);
    }, 1100);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 1 — Smart Journey Planner"
        title="Where are you headed?"
        description="AI compares metro, bus, train, cab, auto, walk and bicycle combinations to find your optimal route."
      />

      {/* Search form */}
      <GlassPanel>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end">
          <Field icon={<MapPin size={15} className="text-cyan-glow" />} label="Source">
            <input
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              placeholder="Enter starting point"
            />
          </Field>
          <Field icon={<Navigation size={15} className="text-violet-glow" />} label="Destination">
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              placeholder="Where to?"
            />
          </Field>
          <Field icon={<Clock size={15} className="text-amber-glow" />} label="Time">
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-100 focus:outline-none"
            >
              <option className="bg-base-800">Now</option>
              <option className="bg-base-800">In 30 min</option>
              <option className="bg-base-800">Custom time</option>
            </select>
          </Field>
          <button
            onClick={handleSearch}
            disabled={searching}
            className="flex h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow px-6 text-sm font-semibold text-base-950 shadow-glow-cyan transition hover:opacity-90 disabled:opacity-60"
          >
            {searching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            {searching ? 'Analyzing...' : 'Find Routes'}
          </button>
        </div>
      </GlassPanel>

      <AnimatePresence mode="wait">
        {searching && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass flex flex-col items-center gap-3 rounded-2xl border border-white/5 p-12 text-center"
          >
            <Loader2 size={28} className="animate-spin text-cyan-glow" />
            <p className="font-display text-sm text-slate-300">
              AI scoring engine evaluating traffic, weather, congestion & safety...
            </p>
          </motion.div>
        )}

        {routes && !searching && (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-3">
              {routes.map((route, i) => (
                <RouteCard
                  key={route.id}
                  route={route}
                  index={i}
                  selected={selectedId === route.id}
                  onSelect={() => setSelectedId(route.id)}
                />
              ))}
            </div>

            <GlassPanel>
              <div className="mb-1 flex items-center gap-2">
                <BarChart3 size={16} className="text-cyan-glow" />
                <p className="font-mono-data text-[11px] uppercase tracking-widest text-cyan-glow/80">
                  Module 2 — AI Route Recommendation Engine
                </p>
              </div>
              <h3 className="font-display mb-4 text-lg font-semibold text-slate-50">
                Route comparison across all factors
              </h3>
              <RouteComparison routes={routes} />
            </GlassPanel>
          </motion.div>
        )}

        {!routes && !searching && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass flex flex-col items-center gap-2 rounded-2xl border border-white/5 p-16 text-center"
          >
            <Search size={28} className="mb-1 text-slate-600" />
            <p className="text-sm text-slate-400">Enter your source and destination, then tap "Find Routes"</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5">
      <div className="mb-1 flex items-center gap-1.5">
        {icon}
        <span className="text-[11px] uppercase tracking-wide text-slate-500">{label}</span>
      </div>
      {children}
    </div>
  );
}

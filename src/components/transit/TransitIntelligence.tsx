import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';
import { SectionHeader, GlassPanel, Pill } from '../common/Common';
import LiveTracking from './LiveTracking';
import { transitVehicles } from '../../utils/mockData';

const FILTERS = ['all', 'metro', 'bus', 'train'] as const;

export default function TransitIntelligence() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');
  const [rerouted, setRerouted] = useState(false);

  const filtered = transitVehicles.filter((v) => filter === 'all' || v.type === filter);
  const delayed = transitVehicles.filter((v) => v.status === 'delayed');

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 4 — Real-Time Transit Intelligence"
        title="Live Arrivals"
        description="Live ETAs, delays, and route changes across metro, bus and train — with automatic AI rerouting."
      />

      {delayed.length > 0 && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass flex flex-col gap-3 rounded-2xl border border-amber-glow/30 bg-amber-glow/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <Sparkles size={18} className="mt-0.5 shrink-0 text-amber-glow" />
              <div>
                <p className="text-sm font-medium text-slate-100">
                  Delay detected on {delayed.map((d) => d.line).join(', ')}
                </p>
                <p className="text-xs text-slate-400">
                  AI recommends an alternate route to avoid {delayed[0].delayMinutes}+ min delays.
                </p>
              </div>
            </div>
            <button
              onClick={() => setRerouted(true)}
              disabled={rerouted}
              className="flex items-center justify-center gap-2 rounded-lg border border-amber-glow/40 bg-amber-glow/10 px-4 py-2 text-xs font-semibold text-amber-glow transition hover:bg-amber-glow/20 disabled:opacity-60"
            >
              <RefreshCw size={13} className={rerouted ? '' : ''} />
              {rerouted ? 'Rerouted' : 'Auto-Reroute Me'}
            </button>
          </motion.div>
        </AnimatePresence>
      )}

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium capitalize transition ${
              filter === f
                ? 'border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow'
                : 'border-white/5 bg-white/[0.02] text-slate-400 hover:text-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <h3 className="font-display mb-4 text-base font-semibold text-slate-50">Live Vehicle Tracking</h3>
          <LiveTracking vehicles={filtered} />
        </GlassPanel>

        <GlassPanel>
          <h3 className="font-display mb-4 text-base font-semibold text-slate-50">Network Summary</h3>
          <div className="space-y-3">
            <SummaryRow label="On-time vehicles" value={`${transitVehicles.filter((v) => v.status === 'on-time').length}`} color="green" />
            <SummaryRow label="Delayed vehicles" value={`${delayed.length}`} color="amber" />
            <SummaryRow label="Avg. delay" value={`${Math.round(delayed.reduce((a, v) => a + v.delayMinutes, 0) / Math.max(delayed.length, 1))} min`} color="rose" />
            <SummaryRow label="Active lines" value={`${new Set(transitVehicles.map((v) => v.line)).size}`} color="cyan" />
          </div>

          <div className="mt-4 rounded-xl border border-violet-glow/20 bg-violet-glow/5 p-3">
            <p className="flex items-center gap-1.5 text-xs font-medium text-violet-glow">
              <Sparkles size={13} /> Route Change Alert
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Green Line delayed 6 min near Egmore. Switching to MRTS reduces total trip time by ~9 min.
            </p>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, color }: { label: string; value: string; color: 'green' | 'amber' | 'rose' | 'cyan' }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-2.5">
      <span className="text-sm text-slate-300">{label}</span>
      <Pill color={color}>{value}</Pill>
    </div>
  );
}

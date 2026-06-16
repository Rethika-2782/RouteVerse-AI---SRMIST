import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hospital, ShieldAlert, Flame, Navigation, Zap, X, type LucideIcon } from 'lucide-react';
import { SectionHeader, GlassPanel, Pill } from '../common/Common';
import { emergencyFacilities } from '../../utils/mockData';
import type { EmergencyFacility } from '../../utils/types';

const TYPE_CONFIG: Record<
  EmergencyFacility['type'],
  { label: string; icon: LucideIcon; color: 'cyan' | 'rose' | 'amber'; iconClass: string }
> = {
  hospital: { label: 'Hospitals', icon: Hospital, color: 'rose', iconClass: 'text-rose-glow' },
  police: { label: 'Police Stations', icon: ShieldAlert, color: 'cyan', iconClass: 'text-cyan-glow' },
  fire: { label: 'Fire Stations', icon: Flame, color: 'amber', iconClass: 'text-amber-glow' },
};

export default function EmergencyNavigation() {
  const [navigating, setNavigating] = useState<EmergencyFacility | null>(null);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Module 7 — Emergency Navigation"
        title="Fastest Route to Help"
        description="One-click navigation to the nearest hospital, police station, or fire station. Emergency mode prioritizes speed over cost and comfort."
      />

      <div className="glass flex items-center gap-3 rounded-2xl border border-rose-glow/30 bg-rose-glow/5 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-glow/10 text-rose-glow">
          <Zap size={18} />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-100">Emergency mode active</p>
          <p className="text-xs text-slate-400">Cost and comfort optimization disabled. Routes are ranked purely by ETA.</p>
        </div>
      </div>

      {(['hospital', 'police', 'fire'] as const).map((type) => {
        const config = TYPE_CONFIG[type];
        const facilities = emergencyFacilities.filter((f) => f.type === type).sort((a, b) => a.etaMinutes - b.etaMinutes);
        return (
          <GlassPanel key={type}>
            <div className="mb-4 flex items-center gap-2">
              <config.icon size={16} className={config.iconClass} />
              <h3 className="font-display text-base font-semibold text-slate-50">{config.label}</h3>
            </div>
            <div className="space-y-2.5">
              {facilities.map((f, i) => (
                <div key={f.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                  <div className="flex items-center gap-3">
                    {i === 0 && <Pill color={config.color}>Nearest</Pill>}
                    <div>
                      <p className="text-sm font-medium text-slate-100">{f.name}</p>
                      <p className="text-xs text-slate-500">
                        {f.distanceKm} km away · ETA {f.etaMinutes} min
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setNavigating(f)}
                    className="flex items-center gap-1.5 rounded-lg border border-cyan-glow/30 bg-cyan-glow/10 px-3 py-1.5 text-xs font-semibold text-cyan-glow transition hover:bg-cyan-glow/20"
                  >
                    <Navigation size={13} />
                    Go
                  </button>
                </div>
              ))}
            </div>
          </GlassPanel>
        );
      })}

      <AnimatePresence>
        {navigating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setNavigating(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong w-full max-w-sm rounded-2xl border border-white/10 p-6 text-center"
            >
              <button onClick={() => setNavigating(null)} className="absolute right-4 top-4 text-slate-500 hover:text-slate-200">
                <X size={18} />
              </button>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-glow/10 text-cyan-glow shadow-glow-cyan">
                <Navigation size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-50">Navigating to</h3>
              <p className="mt-1 text-sm text-slate-300">{navigating.name}</p>
              <p className="mt-3 font-mono-data text-2xl font-bold text-cyan-glow">{navigating.etaMinutes} min</p>
              <p className="text-xs text-slate-500">{navigating.distanceKm} km · fastest route, no stops</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

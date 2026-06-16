import { motion } from 'framer-motion';
import { Clock, Wallet, Leaf, Sparkles, ChevronRight } from 'lucide-react';
import type { RouteOption } from '../../utils/types';
import { ModeIcon, Pill, ScoreRing } from '../common/Common';
import { formatCurrency, scoreColor } from '../../utils/helpers';
import { MODE_LABELS } from '../../utils/constants';

const TAG_LABELS: Record<string, string> = {
  best: 'AI Best Pick',
  fastest: 'Fastest',
  cheapest: 'Cheapest',
  safest: 'Safest',
  eco: 'Eco-Friendly',
};

const TAG_COLORS: Record<string, 'cyan' | 'violet' | 'amber' | 'rose' | 'green'> = {
  best: 'cyan',
  fastest: 'amber',
  cheapest: 'green',
  safest: 'violet',
  eco: 'green',
};

export default function RouteCard({
  route,
  selected,
  onSelect,
  index,
}: {
  route: RouteOption;
  selected?: boolean;
  onSelect?: () => void;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: (index ?? 0) * 0.08 }}
      onClick={onSelect}
      className={`group cursor-pointer rounded-2xl border p-5 transition ${
        selected
          ? 'border-cyan-glow/50 bg-cyan-glow/[0.04] shadow-glow-cyan'
          : 'glass border-white/5 hover:border-white/15'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold text-slate-50">{route.name}</h3>
            {route.tag && <Pill color={TAG_COLORS[route.tag]}>{TAG_LABELS[route.tag]}</Pill>}
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            {route.segments.map((s) => MODE_LABELS[s.mode]).join(' → ')}
          </p>
        </div>
        <ScoreRing score={route.overallScore} label="AI score" size={56} />
      </div>

      {/* Segment chips */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {route.segments.map((seg, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] px-2 py-1">
              <ModeIcon mode={seg.mode} size={13} />
              <span className="text-xs text-slate-300">{seg.duration}m</span>
            </div>
            {i < route.segments.length - 1 && <ChevronRight size={12} className="text-slate-600" />}
          </div>
        ))}
      </div>

      {/* Metrics */}
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/5 pt-4">
        <Metric icon={<Clock size={14} />} label="ETA" value={route.eta} />
        <Metric icon={<Wallet size={14} />} label="Cost" value={formatCurrency(route.totalCost)} />
        <Metric
          icon={<Leaf size={14} />}
          label="Carbon Score"
          value={`${route.carbonScore}`}
          valueClass={scoreColor(route.carbonScore)}
        />
      </div>

      {/* Sub-scores */}
      <div className="mt-3 grid grid-cols-3 gap-3 text-center">
        <SubScore label="Safety" value={route.safetyScore} />
        <SubScore label="Reliability" value={route.reliabilityScore} />
        <SubScore label="Comfort" value={route.comfortScore} />
      </div>

      {/* AI explanation */}
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-violet-glow/20 bg-violet-glow/5 p-3">
        <Sparkles size={14} className="mt-0.5 shrink-0 text-violet-glow" />
        <p className="text-xs leading-relaxed text-slate-300">{route.explanation}</p>
      </div>
    </motion.div>
  );
}

function Metric({ icon, label, value, valueClass = 'text-slate-100' }: { icon: React.ReactNode; label: string; value: string; valueClass?: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-slate-500">
        {icon}
        <span className="text-[11px] uppercase tracking-wide">{label}</span>
      </div>
      <p className={`font-mono-data mt-1 text-sm font-medium ${valueClass}`}>{value}</p>
    </div>
  );
}

function SubScore({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-white/[0.02] py-2">
      <p className={`font-display text-sm font-semibold ${scoreColor(value)}`}>{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

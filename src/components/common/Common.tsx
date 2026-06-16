import type { ReactNode } from 'react';
import {
  TrainFront,
  Bus,
  Train,
  Car,
  Bike,
  Footprints,
  type LucideIcon,
} from 'lucide-react';
import { MODE_COLORS } from '../../utils/constants';
import type { TransportMode } from '../../utils/types';

export function GlassPanel({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`glass rounded-2xl border border-white/5 p-5 ${className}`}>{children}</div>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      {eyebrow && (
        <p className="font-mono-data mb-1 text-[11px] uppercase tracking-[0.2em] text-cyan-glow/80">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-400">{description}</p>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  icon,
  accent = 'cyan',
  suffix,
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
  accent?: 'cyan' | 'violet' | 'amber' | 'rose';
  suffix?: string;
}) {
  const accentMap = {
    cyan: 'text-cyan-glow bg-cyan-glow/10 shadow-glow-cyan',
    violet: 'text-violet-glow bg-violet-glow/10 shadow-glow-violet',
    amber: 'text-amber-glow bg-amber-glow/10',
    rose: 'text-rose-glow bg-rose-glow/10 shadow-glow-rose',
  };
  return (
    <GlassPanel className="flex items-center gap-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentMap[accent]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
          {value}
          {suffix && <span className="ml-1 text-sm font-normal text-slate-400">{suffix}</span>}
        </p>
        <p className="truncate text-xs text-slate-400">{label}</p>
      </div>
    </GlassPanel>
  );
}

export function ScoreRing({
  score,
  label,
  size = 64,
}: {
  score: number;
  label?: string;
  size?: number;
}) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#38E8E0' : score >= 60 ? '#FFB454' : '#FF5C7A';

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={6}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={6}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-sm font-semibold text-slate-50">{score}</span>
        </div>
      </div>
      {label && <p className="text-[11px] text-slate-400">{label}</p>}
    </div>
  );
}

const MODE_ICON_MAP: Record<TransportMode, LucideIcon> = {
  metro: TrainFront,
  bus: Bus,
  train: Train,
  cab: Car,
  auto: Car,
  walk: Footprints,
  bicycle: Bike,
};

export function ModeIcon({ mode, size = 16 }: { mode: TransportMode; size?: number }) {
  const Icon = MODE_ICON_MAP[mode] ?? Car;
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg p-1.5"
      style={{ backgroundColor: `${MODE_COLORS[mode]}1A`, color: MODE_COLORS[mode] }}
    >
      <Icon size={size} />
    </div>
  );
}

export function Pill({ children, color = 'cyan' }: { children: ReactNode; color?: 'cyan' | 'violet' | 'amber' | 'rose' | 'green' }) {
  const colorMap = {
    cyan: 'text-cyan-glow bg-cyan-glow/10 border-cyan-glow/30',
    violet: 'text-violet-glow bg-violet-glow/10 border-violet-glow/30',
    amber: 'text-amber-glow bg-amber-glow/10 border-amber-glow/30',
    rose: 'text-rose-glow bg-rose-glow/10 border-rose-glow/30',
    green: 'text-[#5CFF8F] bg-[#5CFF8F]/10 border-[#5CFF8F]/30',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${colorMap[color]}`}>
      {children}
    </span>
  );
}

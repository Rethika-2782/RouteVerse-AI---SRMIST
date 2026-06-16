import { motion } from 'framer-motion';
import type { TrafficSegment } from '../../utils/types';
import { statusColor } from '../../utils/helpers';
import { Pill } from '../common/Common';

const STATUS_LABELS: Record<string, string> = {
  free: 'Free Flow',
  moderate: 'Moderate',
  congested: 'Congested',
};

const STATUS_PILL: Record<string, 'green' | 'amber' | 'rose'> = {
  free: 'green',
  moderate: 'amber',
  congested: 'rose',
};

export default function TrafficLayer({ segments }: { segments: TrafficSegment[] }) {
  return (
    <div className="space-y-2">
      {/* Schematic map view */}
      <div className="city-grid relative h-56 overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]">
        <svg viewBox="0 0 400 220" className="h-full w-full">
          {segments.map((seg, i) => {
            const y = 30 + i * 26;
            return (
              <g key={seg.id}>
                <motion.line
                  x1={20}
                  y1={y}
                  x2={380}
                  y2={y}
                  stroke={statusColor(seg.status)}
                  strokeWidth={4}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: i * 0.08 }}
                  opacity={0.85}
                />
                <text x={20} y={y - 6} fill="#94A3B8" fontSize="9" fontFamily="monospace">
                  {seg.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {segments.map((seg) => (
          <div
            key={seg.id}
            className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: statusColor(seg.status), boxShadow: `0 0 8px ${statusColor(seg.status)}` }}
              />
              <span className="text-sm text-slate-300">{seg.name}</span>
            </div>
            <Pill color={STATUS_PILL[seg.status]}>{STATUS_LABELS[seg.status]}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';

type HeatmapType = 'traffic' | 'crowd' | 'safety';

const GRID_SIZE = 12;

// Deterministic pseudo-random generator so values stay stable across renders
function seededValue(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.1) * 43758.5453;
  return Math.abs(n - Math.floor(n));
}

const TYPE_CONFIG: Record<HeatmapType, { label: string; seed: number; lowColor: string; highColor: string }> = {
  traffic: { label: 'Traffic Heatmap', seed: 1, lowColor: '94,232,224', highColor: '255,92,122' },
  crowd: { label: 'Crowd Heatmap', seed: 2, lowColor: '56,232,224', highColor: '255,180,84' },
  safety: { label: 'Safety Heatmap', seed: 3, lowColor: '255,92,122', highColor: '92,255,143' },
};

export default function HeatmapView() {
  const [active, setActive] = useState<HeatmapType>('traffic');
  const config = TYPE_CONFIG[active];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(TYPE_CONFIG) as HeatmapType[]).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              active === key
                ? 'border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow'
                : 'border-white/5 bg-white/[0.02] text-slate-400 hover:text-slate-200'
            }`}
          >
            {TYPE_CONFIG[key].label}
          </button>
        ))}
      </div>

      <div
        className="grid gap-0.5 overflow-hidden rounded-xl border border-white/5 p-1"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const intensity = seededValue(x, y, config.seed);
          const color = `rgba(${intensity > 0.5 ? config.highColor : config.lowColor}, ${0.15 + intensity * 0.55})`;
          return (
            <div
              key={idx}
              className="aspect-square rounded-[2px] transition-colors duration-500"
              style={{ backgroundColor: color }}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500">
        <span>Low intensity</span>
        <div className="h-2 flex-1 mx-3 rounded-full bg-gradient-to-r" style={{
          backgroundImage: `linear-gradient(to right, rgba(${config.lowColor},0.3), rgba(${config.highColor},0.8))`
        }} />
        <span>High intensity</span>
      </div>
    </div>
  );
}

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import type { RouteOption } from '../../utils/types';

const COLORS = ['#38E8E0', '#9D6BFF', '#FFB454'];

type ScoreRow = Record<string, number | string>;

function toScoreMap(routes: RouteOption[], getValue: (r: RouteOption) => number): Record<string, number> {
  const map: Record<string, number> = {};
  for (const r of routes) {
    map[r.name] = getValue(r);
  }
  return map;
}

export default function RouteComparison({ routes }: { routes: RouteOption[] }) {
  const maxDuration = Math.max(...routes.map((r) => r.totalDuration));
  const maxCost = Math.max(...routes.map((r) => r.totalCost));

  const data: ScoreRow[] = [
    { metric: 'Speed', ...toScoreMap(routes, (r) => Math.round((1 - r.totalDuration / (maxDuration * 1.2)) * 100)) },
    { metric: 'Cost', ...toScoreMap(routes, (r) => Math.round((1 - r.totalCost / (maxCost * 1.2)) * 100)) },
    { metric: 'Safety', ...toScoreMap(routes, (r) => r.safetyScore) },
    { metric: 'Comfort', ...toScoreMap(routes, (r) => r.comfortScore) },
    { metric: 'Reliability', ...toScoreMap(routes, (r) => r.reliabilityScore) },
    { metric: 'Carbon', ...toScoreMap(routes, (r) => r.carbonScore) },
  ];

  return (
    <div className="h-[340px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis dataKey="metric" tick={{ fill: '#94A3B8', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
          {routes.map((r, i) => (
            <Radar
              key={r.id}
              name={r.name}
              dataKey={r.name}
              stroke={COLORS[i % COLORS.length]}
              fill={COLORS[i % COLORS.length]}
              fillOpacity={0.15}
              strokeWidth={2}
            />
          ))}
          <Legend wrapperStyle={{ fontSize: 12, color: '#94A3B8' }} />
          <Tooltip
            contentStyle={{ background: '#10162A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: '#E2E8F0' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
